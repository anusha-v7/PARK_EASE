/*
# ParkEase core schema: profiles, parking_locations, parking_slots, bookings

1. Purpose
   Replace the browser-storage demo data layer with a real PostgreSQL (Supabase)
   backend for the ParkEase parking app in Bengaluru.

2. New Tables
   - profiles: extends Supabase auth users (full_name, phone, vehicle_number, role).
   - parking_locations: the 12 Bengaluru parking facilities with pricing, hours,
     coordinates and image references.
   - parking_slots: individual bays per location with code, level, vehicle type,
     price and a sample status (available/occupied/reserved). Status is SAMPLE
     data for demonstration only, not live physical availability.
   - bookings: reservations linking an authenticated user to a slot with a time
     window, vehicle info, amounts and status.

3. Double-booking prevention
   - Exclusion constraint bookings_no_overlap blocks two active bookings on the
     same slot with overlapping time windows, at the database level.
   - create_booking_safe additionally checks overlap first and raises friendly
     errors.

4. Security
   - RLS enabled on all four tables.
   - parking_locations and parking_slots: public read for anon + authenticated.
   - bookings: authenticated only, owner-scoped via auth.uid() = user_id.
   - profiles: authenticated only, own row via auth.uid() = id; rows created by
     the handle_new_user trigger at sign-up.
   - Explicit grants for anon, authenticated and service_role.

5. Functions and triggers
   - handle_new_user trigger: auto-creates a profile row at sign-up.
   - set_updated_at trigger: maintains bookings.updated_at.
   - create_booking_safe: atomic booking creation with overlap prevention.
   - cancel_booking_safe: atomic cancel scoped to the owning user.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  vehicle_number text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'driver',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.parking_locations (
  id text PRIMARY KEY,
  name text NOT NULL,
  facility_type text NOT NULL DEFAULT 'Multi-Level Garage',
  zone text NOT NULL,
  address text NOT NULL,
  distance_km numeric NOT NULL DEFAULT 1.0,
  lat double precision NOT NULL,
  lng double precision NOT NULL,
  price_per_hour numeric NOT NULL,
  daily_max numeric NOT NULL,
  open_time text NOT NULL DEFAULT '00:00',
  close_time text NOT NULL DEFAULT '23:59',
  is_24_hours boolean NOT NULL DEFAULT false,
  is_open boolean NOT NULL DEFAULT true,
  vehicle_types text[] NOT NULL DEFAULT '{}',
  amenities text[] NOT NULL DEFAULT '{}',
  image text NOT NULL DEFAULT '',
  gallery text[] NOT NULL DEFAULT '{}',
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.parking_slots (
  id text PRIMARY KEY,
  location_id text NOT NULL REFERENCES public.parking_locations(id) ON DELETE CASCADE,
  code text NOT NULL,
  zone_name text NOT NULL DEFAULT '',
  level text NOT NULL DEFAULT 'Ground',
  status text NOT NULL DEFAULT 'available'
    CHECK (status IN ('available','occupied','reserved')),
  vehicle_type text NOT NULL DEFAULT 'Car',
  price_per_hour numeric NOT NULL,
  covered boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference text NOT NULL UNIQUE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  location_id text NOT NULL REFERENCES public.parking_locations(id) ON DELETE CASCADE,
  slot_id text NOT NULL REFERENCES public.parking_slots(id) ON DELETE CASCADE,
  driver_name text NOT NULL DEFAULT '',
  vehicle_type text NOT NULL DEFAULT 'Car',
  vehicle_number text NOT NULL DEFAULT '',
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  duration_hours numeric NOT NULL,
  hourly_rate numeric NOT NULL,
  subtotal numeric NOT NULL,
  service_fee numeric NOT NULL DEFAULT 0,
  total_amount numeric NOT NULL,
  status text NOT NULL DEFAULT 'Confirmed' CHECK (status IN ('Confirmed','Cancelled')),
  payment_status text NOT NULL DEFAULT 'Pay at Facility (Simulated)',
  cancelled_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT bookings_time_order CHECK (ends_at > starts_at)
);

CREATE INDEX IF NOT EXISTS idx_parking_slots_location ON public.parking_slots(location_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON public.bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_slot ON public.bookings(slot_id);
CREATE INDEX IF NOT EXISTS idx_bookings_window ON public.bookings(slot_id, starts_at, ends_at);

CREATE EXTENSION IF NOT EXISTS btree_gist;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_no_overlap
EXCLUDE USING gist (
  slot_id WITH =,
  tstzrange(starts_at, ends_at) WITH &&
) WHERE (status = 'Confirmed');

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, vehicle_number)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'vehicle_number', '')
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS bookings_set_updated_at ON public.bookings;
CREATE TRIGGER bookings_set_updated_at
BEFORE UPDATE ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE OR REPLACE FUNCTION public.create_booking_safe(
  p_location_id text,
  p_slot_id text,
  p_driver_name text,
  p_vehicle_type text,
  p_vehicle_number text,
  p_starts_at timestamptz,
  p_duration_hours numeric
) RETURNS public.bookings
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_slot public.parking_slots;
  v_conflict bookings;
  v_rate numeric;
  v_subtotal numeric;
  v_total numeric;
  v_service_fee numeric := 0.5;
  v_ref text;
  v_max_cap numeric;
  v_out bookings;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Sign in to create a booking';
  END IF;

  SELECT * INTO v_slot FROM public.parking_slots
  WHERE id = p_slot_id AND location_id = p_location_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Selected parking slot could not be found';
  END IF;
  IF v_slot.status <> 'available' THEN
    RAISE EXCEPTION 'Slot % is not available. Please choose another green slot', v_slot.code;
  END IF;

  SELECT * INTO v_conflict
  FROM public.bookings b
  WHERE b.slot_id = p_slot_id
    AND b.status = 'Confirmed'
    AND b.starts_at < (p_starts_at + make_interval(hours => p_duration_hours))
    AND b.ends_at > p_starts_at
  LIMIT 1;
  IF FOUND THEN
    RAISE EXCEPTION 'Slot % already has an active reservation overlapping this time window', v_slot.code;
  END IF;

  v_rate := v_slot.price_per_hour;
  v_subtotal := ROUND((v_rate * p_duration_hours)::numeric, 2);
  v_max_cap := ROUND((v_rate * 24)::numeric, 2);
  IF v_subtotal > v_max_cap THEN
    v_subtotal := v_max_cap;
  END IF;
  v_total := ROUND((v_subtotal + v_service_fee)::numeric, 2);
  v_ref := 'PK-' || to_char(now(), 'YYYY') || '-' || floor(1000 + random()*9000)::int;

  INSERT INTO public.bookings (
    booking_reference, user_id, location_id, slot_id,
    driver_name, vehicle_type, vehicle_number,
    starts_at, ends_at, duration_hours,
    hourly_rate, subtotal, service_fee, total_amount,
    status, payment_status
  ) VALUES (
    v_ref, auth.uid(), p_location_id, p_slot_id,
    p_driver_name, p_vehicle_type, upper(p_vehicle_number),
    p_starts_at, p_starts_at + make_interval(hours => p_duration_hours), p_duration_hours,
    v_rate, v_subtotal, v_service_fee, v_total,
    'Confirmed', 'Pay at Facility (Simulated)'
  )
  RETURNING * INTO v_out;

  RETURN v_out;
END;
$$;

CREATE OR REPLACE FUNCTION public.cancel_booking_safe(p_booking_reference text)
RETURNS public.bookings
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_out bookings;
BEGIN
  UPDATE public.bookings
  SET status = 'Cancelled',
      payment_status = 'Voided (Simulated)',
      cancelled_at = now()
  WHERE booking_reference = p_booking_reference
    AND user_id = auth.uid()
    AND status = 'Confirmed'
  RETURNING * INTO v_out;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Booking not found or already cancelled';
  END IF;
  RETURN v_out;
END;
$$;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parking_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parking_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.parking_locations, public.parking_slots TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.bookings TO authenticated;
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.parking_locations, public.parking_slots, public.bookings TO service_role;
GRANT SELECT, UPDATE ON public.profiles TO service_role;

DROP POLICY IF EXISTS "Public can read locations" ON public.parking_locations;
CREATE POLICY "Public can read locations"
ON public.parking_locations FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read slots" ON public.parking_slots;
CREATE POLICY "Public can read slots"
ON public.parking_slots FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Users can read own bookings" ON public.bookings;
CREATE POLICY "Users can read own bookings"
ON public.bookings FOR SELECT
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own bookings" ON public.bookings;
CREATE POLICY "Users can insert own bookings"
ON public.bookings FOR INSERT
TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own bookings" ON public.bookings;
CREATE POLICY "Users can update own bookings"
ON public.bookings FOR UPDATE
TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own bookings" ON public.bookings;
CREATE POLICY "Users can delete own bookings"
ON public.bookings FOR DELETE
TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
CREATE POLICY "Users can read own profile"
ON public.profiles FOR SELECT
TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

REVOKE EXECUTE ON FUNCTION public.create_booking_safe FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.cancel_booking_safe FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_booking_safe TO authenticated;
GRANT EXECUTE ON FUNCTION public.cancel_booking_safe TO authenticated;