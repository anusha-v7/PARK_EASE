/*
# Seed Bengaluru parking locations and sample slots

1. Purpose
   Populate parking_locations with the 12 Bengaluru facilities already shown in
   the UI (matching js/data.js) and generate parking_slots rows for each zone
   config, mirroring the slot codes and sample statuses the frontend generates.

2. Data
   - 12 locations with stable text ids (loc-central-plaza, etc).
   - 414 slots total, generated from the same zoneConfigs as js/data.js so
     slot codes (A01..) and sample occupied/reserved statuses match the demo.
   - Sample statuses are DEMONSTRATION DATA ONLY, not live availability.

3. Security
   - Data only; no policy changes. Reads are governed by the public-read
     policies from the schema migration.
*/

INSERT INTO public.parking_locations
  (id, name, facility_type, zone, address, distance_km, lat, lng,
   price_per_hour, daily_max, open_time, close_time, is_24_hours, is_open,
   vehicle_types, amenities, image, gallery, description)
VALUES
  ('loc-central-plaza','MG Road Central Multi-Level Garage','Multi-Level Garage','MG Road – Central Bengaluru','MG Road, Bengaluru, Karnataka 560001',0.6,12.9756,77.6068,4.5,24.0,'00:00','23:59',true,true,
   ARRAY['Car','SUV','EV','Motorcycle'],
   ARRAY['24/7 CCTV','EV Charging','Covered Bays','Elevator Access','Automated Gate','Accessible Bays'],
   'https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Flagship multi-level public parking structure in the heart of Central Bengaluru on MG Road. Features wide turning lanes, LED bay guidance, and rapid pedestrian access to the MG Road commercial plaza and Metro station.'),
  ('loc-tech-ev-deck','Brigade Road Smart EV Deck','Underground Smart Deck','Brigade Road – Central Bengaluru','Brigade Road, Bengaluru, Karnataka 560001',1.4,12.9686,77.6068,5.0,28.0,'05:30','23:30',false,true,
   ARRAY['Car','SUV','EV'],
   ARRAY['EV Fast Charging','LED Bay Guidance','24/7 Security Patrol','Covered Bays','License Plate Recognition'],
   'https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Modern underground smart parking deck near Brigade Road equipped with numbered bay guidance and dedicated Level 2 EV charging bays.'),
  ('loc-metro-transit','Indiranagar Park & Ride Plaza','Outdoor Transit Lot','Indiranagar – East Bengaluru','100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',2.3,12.9719,77.6412,2.5,12.0,'00:00','23:59',true,true,
   ARRAY['Car','SUV','Motorcycle'],
   ARRAY['Direct Rail Access','Solar Canopy Bays','24/7 CCTV','Well-Lit Walkways','Accessible Bays'],
   'https://images.pexels.com/photos/5083116/pexels-photo-5083116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/5083116/pexels-photo-5083116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/36569207/pexels-photo-36569207.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/14833543/pexels-photo-14833543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Expansive surface Park & Ride facility near Indiranagar Metro station, ideal for affordable full-day public parking along 100 Feet Road.'),
  ('loc-harborfront','Koramangala Commercial Parking Deck','Commercial Parking Deck','Koramangala – South Bengaluru','80 Feet Road, Koramangala, Bengaluru, Karnataka 560034',1.9,12.9352,77.6245,3.75,20.0,'06:00','00:00',false,true,
   ARRAY['Car','SUV','EV','Motorcycle'],
   ARRAY['Rooftop Scenic Deck','Elevator Access','EV Charging','24/7 CCTV','Restrooms'],
   'https://images.pexels.com/photos/16551615/pexels-photo-16551615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/16551615/pexels-photo-16551615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Busy commercial parking structure serving Koramangala shopping and dining streets, offering covered lower decks and an open-air rooftop deck.'),
  ('loc-civic-indoor','Whitefield Tech Park Underground Garage','Indoor Garage','Whitefield – East Bengaluru','ITPL Main Road, Whitefield, Bengaluru, Karnataka 560066',0.9,12.9698,77.7500,4.0,22.0,'06:00','22:00',false,true,
   ARRAY['Car','SUV','EV'],
   ARRAY['Climate Protected','Elevator Access','Security Desk','Accessible Bays','Contactless Exit'],
   'https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/388829/pexels-photo-388829.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Bright, well-ventilated indoor parking facility serving Whitefield tech park campuses, ITPL offices, and business visitors.'),
  ('loc-express-canopy','Electronic City Express Covered Lot','Covered Canopy Lot','Electronic City – South Bengaluru','Hosur Road, Electronic City, Bengaluru, Karnataka 560100',3.4,12.8452,77.6602,2.0,10.0,'00:00','23:59',true,true,
   ARRAY['Car','SUV','Motorcycle'],
   ARRAY['Weather Canopies','24/7 Shuttle Stop','24/7 CCTV','Oversized SUV Bays','Automated Gate'],
   'https://images.pexels.com/photos/14833543/pexels-photo-14833543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/14833543/pexels-photo-14833543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/5083116/pexels-photo-5083116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'High-capacity covered canopy parking lot on Hosur Road designed for Electronic City commuters and long-stay tech park employees seeking budget-friendly protection.'),
  ('loc-jayanagar-residential','Jayanagar 4th Block Residential Parking','Residential & Public Lot','Jayanagar – South Bengaluru','4th Block, Jayanagar, Bengaluru, Karnataka 560011',1.1,12.9250,77.5938,1.5,8.0,'06:00','22:00',false,true,
   ARRAY['Car','SUV','Motorcycle'],
   ARRAY['Well-Lit Walkways','24/7 CCTV','Accessible Bays','Attendant on Duty'],
   'https://images.pexels.com/photos/29566909/pexels-photo-29566909.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/29566909/pexels-photo-29566909.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/29566893/pexels-photo-29566893.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/5083116/pexels-photo-5083116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Organized residential and public parking lot serving Jayanagar 4th Block shopping complex and surrounding neighborhood streets.'),
  ('loc-malleshwaram-street','Malleshwaram 8th Cross Public Parking','Street-Side Organized Lot','Malleshwaram – West Bengaluru','8th Cross, Malleshwaram, Bengaluru, Karnataka 560003',1.7,13.0035,77.5709,1.5,8.0,'06:00','22:00',false,true,
   ARRAY['Car','Motorcycle'],
   ARRAY['Attendant on Duty','Well-Lit Walkways','24/7 CCTV'],
   'https://images.pexels.com/photos/36569207/pexels-photo-36569207.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/36569207/pexels-photo-36569207.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/29566903/pexels-photo-29566903.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/39556031/pexels-photo-39556031.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Street-side organized parking along Malleshwaram 8th Cross, convenient for the flower market, local temples, and shopping street visitors.'),
  ('loc-yeshwanthpur-plaza','Yeshwanthpur Metro Plaza Parking','Multi-Level Garage','Yeshwanthpur – North-West Bengaluru','Tumkur Road, Yeshwanthpur, Bengaluru, Karnataka 560022',2.6,13.0284,77.5530,3.0,16.0,'05:00','23:30',false,true,
   ARRAY['Car','SUV','EV','Motorcycle'],
   ARRAY['Direct Rail Access','EV Charging','Covered Bays','Elevator Access','24/7 CCTV'],
   'https://images.pexels.com/photos/6136873/pexels-photo-6136873.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/6136873/pexels-photo-6136873.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/17082528/pexels-photo-17082528.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Multi-level parking plaza beside Yeshwanthpur railway and metro interchange on Tumkur Road, ideal for rail commuters and long-stay parking.'),
  ('loc-hebbal-flyover','Hebbal Flyover Junction Parking','Covered Canopy Lot','Hebbal – North Bengaluru','Bellary Road, Hebbal, Bengaluru, Karnataka 560024',3.1,13.0358,77.5970,2.0,11.0,'00:00','23:59',true,true,
   ARRAY['Car','SUV','Motorcycle'],
   ARRAY['Weather Canopies','24/7 CCTV','Automated Gate','Airport Shuttle Stop'],
   'https://images.pexels.com/photos/29566896/pexels-photo-29566896.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/29566896/pexels-photo-29566896.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/29566897/pexels-photo-29566897.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/14833543/pexels-photo-14833543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'High-throughput covered parking at the Hebbal flyover junction on Bellary Road, popular with airport-bound commuters and tech park shuttles.'),
  ('loc-marathahalli-street','Marathahalli Market Street Parking','Street-Side Organized Lot','Marathahalli – East Bengaluru','Outer Ring Road, Marathahalli, Bengaluru, Karnataka 560037',2.8,12.9569,77.7011,2.0,10.0,'06:00','23:00',false,true,
   ARRAY['Car','SUV','Motorcycle'],
   ARRAY['Attendant on Duty','Well-Lit Walkways','24/7 CCTV','Accessible Bays'],
   'https://images.pexels.com/photos/17051850/pexels-photo-17051850.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/17051850/pexels-photo-17051850.jpeg?auto=compress&cs=tinysrgb&h=650&w//home/project940','https://images.pexels.com/photos/36569207/pexels-photo-36569207.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/29566909/pexels-photo-29566909.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Organized street-side parking near Marathahalli market and Outer Ring Road, serving the bustling shopping lanes and nearby office clusters.'),
  ('loc-rajajinagar-tower','Rajajinagar Metro Tower Parking','Indoor Garage','Rajajinagar – West Bengaluru','Dr Rajkumar Road, Rajajinagar, Bengaluru, Karnataka 560010',2.2,12.9982,77.5526,2.5,14.0,'06:00','23:00',false,true,
   ARRAY['Car','SUV','EV'],
   ARRAY['Elevator Access','EV Charging','Security Desk','Covered Bays','24/7 CCTV'],
   'https://images.pexels.com/photos/4486743/pexels-photo-4486743.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
   ARRAY['https://images.pexels.com/photos/4486743/pexels-photo-4486743.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/6915501/pexels-photo-6915501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940','https://images.pexels.com/photos/36259607/pexels-photo-36259607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'],
   'Indoor garage tower on Dr Rajkumar Road serving Rajajinagar metro commuters, Orion Mall visitors, and nearby residential blocks.')
ON CONFLICT (id) DO NOTHING;

-- Generate slots per zone config, matching js/data.js sample occupancy patterns.
-- EV assignments and occupied/reserved indices mirror the frontend demo data.
WITH zone_configs AS (
  SELECT * FROM (VALUES
    ('loc-central-plaza','A','Level 1 — Express Entry','L1',true,18,
     ARRAY[2,3,5,8,9,12,14,17], ARRAY[4,11,16], ARRAY[1,6]::int[]),
    ('loc-central-plaza','B','Level 2 — Standard & SUV','L2',true,18,
     ARRAY[1,4,7,10,13,15], ARRAY[6,18], ARRAY[2,8]::int[]),
    ('loc-central-plaza','C','Level 3 — Long Stay','L3',true,12,
     ARRAY[3,6,10], ARRAY[5], ARRAY[]::int[]),
    ('loc-tech-ev-deck','A','Zone A — EV & Compact','B1',true,18,
     ARRAY[1,2,4,5,7,8,10,12,13,15,17], ARRAY[3,9,14], ARRAY[1,2,3,6,11,16]::int[]),
    ('loc-tech-ev-deck','B','Zone B — General Deck','B2',true,12,
     ARRAY[2,4,6,8,9,11], ARRAY[5,10], ARRAY[1,7]::int[]),
    ('loc-metro-transit','A','North Solar Row','Ground',true,18,
     ARRAY[3,6,12,15], ARRAY[2,9], ARRAY[]::int[]),
    ('loc-metro-transit','B','South Open Bays','Ground',false,18,
     ARRAY[1,5,11,14,17], ARRAY[7], ARRAY[]::int[]),
    ('loc-harborfront','A','Deck 1 — Promenade Level','D1',true,18,
     ARRAY[1,2,4,5,6,8,9,10,12,13,14,16,18], ARRAY[3,7,15], ARRAY[11,17]::int[]),
    ('loc-harborfront','B','Deck 2 — Rooftop','Roof',false,12,
     ARRAY[1,3,5,7,9,11], ARRAY[2,8], ARRAY[]::int[]),
    ('loc-civic-indoor','A','Zone A — Civic Hall Access','P1',true,18,
     ARRAY[1,3,4,6,8,10,11,13,15,16], ARRAY[2,14], ARRAY[5,12]::int[]),
    ('loc-civic-indoor','B','Zone B — East Wing','P1',true,12,
     ARRAY[2,5,8,10], ARRAY[4,9], ARRAY[]::int[]),
    ('loc-express-canopy','A','Canopy Row A','Ground',true,18,
     ARRAY[2,7,13], ARRAY[4], ARRAY[]::int[]),
    ('loc-express-canopy','B','Canopy Row B','Ground',true,18,
     ARRAY[5,10,16], ARRAY[8,12], ARRAY[]::int[]),
    ('loc-jayanagar-residential','A','Block A — Shopping Complex','Ground',false,18,
     ARRAY[1,3,6,8,11,14], ARRAY[4,12], ARRAY[]::int[]),
    ('loc-jayanagar-residential','B','Block B — Residential Lane','Ground',false,18,
     ARRAY[2,5,9,15], ARRAY[7], ARRAY[]::int[]),
    ('loc-malleshwaram-street','A','Cross Lane A','Ground',false,18,
     ARRAY[1,2,5,7,10,13], ARRAY[6], ARRAY[]::int[]),
    ('loc-malleshwaram-street','B','Cross Lane B','Ground',false,18,
     ARRAY[3,8,12,16], ARRAY[9,14], ARRAY[]::int[]),
    ('loc-yeshwanthpur-plaza','A','Level 1 — Metro Access','L1',true,18,
     ARRAY[1,4,6,9,12,15], ARRAY[2,10], ARRAY[5,14]::int[]),
    ('loc-yeshwanthpur-plaza','B','Level 2 — Long Stay','L2',true,12,
     ARRAY[2,5,8,11], ARRAY[4], ARRAY[]::int[]),
    ('loc-hebbal-flyover','A','Canopy Row A','Ground',true,18,
     ARRAY[2,4,7,11,15], ARRAY[5], ARRAY[]::int[]),
    ('loc-hebbal-flyover','B','Canopy Row B','Ground',true,18,
     ARRAY[1,6,9,14], ARRAY[10], ARRAY[]::int[]),
    ('loc-marathahalli-street','A','Market Row A','Ground',false,18,
     ARRAY[1,3,5,8,12,16], ARRAY[6], ARRAY[]::int[]),
    ('loc-marathahalli-street','B','Market Row B','Ground',false,18,
     ARRAY[2,7,10,15], ARRAY[4,13], ARRAY[]::int[]),
    ('loc-rajajinagar-tower','A','Level 1 — Metro Access','P1',true,18,
     ARRAY[1,3,6,8,11,14,17], ARRAY[4,12], ARRAY[2,9]::int[]),
    ('loc-rajajinagar-tower','B','Level 2 — Standard','P2',true,12,
     ARRAY[2,4,7,10], ARRAY[5], ARRAY[]::int[])
  ) AS z(location_id, code, zone_name, level, covered, count, occupied, reserved, ev)
),
expanded AS (
  SELECT
    z.location_id,
    z.code,
    z.zone_name,
    z.level,
    z.covered,
    z.ev,
    z.occupied,
    z.reserved,
    l.vehicle_types,
    l.price_per_hour,
    g.i
  FROM zone_configs z
  JOIN public.parking_locations l ON l.id = z.location_id
  CROSS JOIN LATERAL generate_series(1, z.count) AS g(i)
)
INSERT INTO public.parking_slots (id, location_id, code, zone_name, level, status, vehicle_type, price_per_hour, covered)
SELECT
  e.location_id || '-' || e.code || lpad(e.i::text, 2, '0'),
  e.location_id,
  e.code || lpad(e.i::text, 2, '0'),
  e.zone_name,
  e.level,
  CASE
    WHEN e.occupied @> ARRAY[e.i] THEN 'occupied'
    WHEN e.reserved @> ARRAY[e.i] THEN 'reserved'
    ELSE 'available'
  END,
  CASE WHEN e.ev @> ARRAY[e.i] THEN 'EV'
       ELSE e.vehicle_types[(e.i + ascii(e.code)) % array_length(e.vehicle_types,1) + 1]
  END,
  CASE WHEN e.ev @> ARRAY[e.i] THEN e.price_per_hour + 1 ELSE e.price_per_hour END,
  e.covered
FROM expanded e
ON CONFLICT (id) DO NOTHING;