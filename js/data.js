/* ==========================================================================
   ParkEase — Database-Ready Demonstration Data Models
   Structured to mirror future MySQL / SQLAlchemy tables:
     1. USERS
     2. PARKING_LOCATIONS
     3. PARKING_SLOTS
     4. VEHICLES
     5. BOOKINGS
     6. PAYMENTS
   NOTE: Demonstration data only. Not a live database.
   ========================================================================== */

(function (global) {
  'use strict';

  const DEMO_STATS = {
    total_locations: 28,
    total_spaces: 14250,
    available_spaces: 4680,
    registered_users: 38420,
    city: 'Bengaluru, Karnataka, India',
    is_demo: true
  };

  /* 1. Users (no passwords stored) */
  const USERS = [
    {
      user_id: 'usr-demo-001',
      full_name: 'Jordan Taylor',
      email: 'jordan.demo@parkease.local',
      phone: '+1 555-0192',
      role: 'driver',
      is_demo: true,
      created_at: '2026-10-12T09:00:00.000Z'
    }
  ];

  /* 4. Vehicles */
  const VEHICLES = [
    {
      vehicle_id: 'veh-demo-001',
      user_id: 'usr-demo-001',
      registration_number: 'DEMO-4082',
      vehicle_type: 'Car',
      label: 'Primary Sedan',
      created_at: '2026-10-12T09:05:00.000Z'
    }
  ];

  /* 2. ParkingLocations — Bengaluru, Karnataka, India */
  const PARKING_LOCATIONS = [
    {
      id: 'loc-central-plaza',
      name: 'MG Road Central Multi-Level Garage',
      facilityType: 'Multi-Level Garage',
      zone: 'MG Road – Central Bengaluru',
      address: 'MG Road, Bengaluru, Karnataka 560001',
      distanceKm: 0.6,
      lat: 12.9756,
      lng: 77.6068,
      pricePerHour: 4.5,
      dailyMax: 24.0,
      openTime: '00:00',
      closeTime: '23:59',
      is24Hours: true,
      isOpen: true,
      vehicleTypes: ['Car', 'SUV', 'EV', 'Motorcycle'],
      amenities: [
        '24/7 CCTV',
        'EV Charging',
        'Covered Bays',
        'Elevator Access',
        'Automated Gate',
        'Accessible Bays'
      ],
      image: 'https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      gallery: [
        'https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
      ],
      description:
        'Flagship multi-level public parking structure in the heart of Central Bengaluru on MG Road. Features wide turning lanes, LED bay guidance, and rapid pedestrian access to the MG Road commercial plaza and Metro station.',
      zoneConfigs: [
        {
          code: 'A',
          name: 'Level 1 — Express Entry',
          level: 'L1',
          covered: true,
          count: 18,
          occupiedIndices: [2, 3, 5, 8, 9, 12, 14, 17],
          reservedIndices: [4, 11, 16],
          evIndices: [1, 6]
        },
        {
          code: 'B',
          name: 'Level 2 — Standard & SUV',
          level: 'L2',
          covered: true,
          count: 18,
          occupiedIndices: [1, 4, 7, 10, 13, 15],
          reservedIndices: [6, 18],
          evIndices: [2, 8]
        },
        {
          code: 'C',
          name: 'Level 3 — Long Stay',
          level: 'L3',
          covered: true,
          count: 12,
          occupiedIndices: [3, 6, 10],
          reservedIndices: [5],
          evIndices: []
        }
      ]
    },
    {
      id: 'loc-tech-ev-deck',
      name: 'Brigade Road Smart EV Deck',
      facilityType: 'Underground Smart Deck',
      zone: 'Brigade Road – Central Bengaluru',
      address: 'Brigade Road, Bengaluru, Karnataka 560001',
      distanceKm: 1.4,
      lat: 12.9686,
      lng: 77.6068,
      pricePerHour: 5.0,
      dailyMax: 28.0,
      openTime: '05:30',
      closeTime: '23:30',
      is24Hours: false,
      isOpen: true,
      vehicleTypes: ['Car', 'SUV', 'EV'],
      amenities: [
        'EV Fast Charging',
        'LED Bay Guidance',
        '24/7 Security Patrol',
        'Covered Bays',
        'License Plate Recognition'
      ],
      image: 'https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      gallery: [
        'https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
      ],
      description:
        'Modern underground smart parking deck near Brigade Road equipped with numbered bay guidance and dedicated Level 2 EV charging bays.',
      zoneConfigs: [
        {
          code: 'A',
          name: 'Zone A — EV & Compact',
          level: 'B1',
          covered: true,
          count: 18,
          occupiedIndices: [1, 2, 4, 5, 7, 8, 10, 12, 13, 15, 17],
          reservedIndices: [3, 9, 14],
          evIndices: [1, 2, 3, 6, 11, 16]
        },
        {
          code: 'B',
          name: 'Zone B — General Deck',
          level: 'B2',
          covered: true,
          count: 12,
          occupiedIndices: [2, 4, 6, 8, 9, 11],
          reservedIndices: [5, 10],
          evIndices: [1, 7]
        }
      ]
    },
    {
      id: 'loc-metro-transit',
      name: 'Indiranagar Park & Ride Plaza',
      facilityType: 'Outdoor Transit Lot',
      zone: 'Indiranagar – East Bengaluru',
      address: '100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038',
      distanceKm: 2.3,
      lat: 12.9719,
      lng: 77.6412,
      pricePerHour: 2.5,
      dailyMax: 12.0,
      openTime: '00:00',
      closeTime: '23:59',
      is24Hours: true,
      isOpen: true,
      vehicleTypes: ['Car', 'SUV', 'Motorcycle'],
      amenities: [
        'Direct Rail Access',
        'Solar Canopy Bays',
        '24/7 CCTV',
        'Well-Lit Walkways',
        'Accessible Bays'
      ],
      image: 'https://images.pexels.com/photos/5083116/pexels-photo-5083116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      gallery: [
        'https://images.pexels.com/photos/5083116/pexels-photo-5083116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/36569207/pexels-photo-36569207.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/14833543/pexels-photo-14833543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
      ],
      description:
        'Expansive surface Park & Ride facility near Indiranagar Metro station, ideal for affordable full-day public parking along 100 Feet Road.',
      zoneConfigs: [
        {
          code: 'A',
          name: 'North Solar Row',
          level: 'Ground',
          covered: true,
          count: 18,
          occupiedIndices: [3, 6, 12, 15],
          reservedIndices: [2, 9],
          evIndices: []
        },
        {
          code: 'B',
          name: 'South Open Bays',
          level: 'Ground',
          covered: false,
          count: 18,
          occupiedIndices: [1, 5, 11, 14, 17],
          reservedIndices: [7],
          evIndices: []
        }
      ]
    },
    {
      id: 'loc-harborfront',
      name: 'Koramangala Commercial Parking Deck',
      facilityType: 'Commercial Parking Deck',
      zone: 'Koramangala – South Bengaluru',
      address: '80 Feet Road, Koramangala, Bengaluru, Karnataka 560034',
      distanceKm: 1.9,
      lat: 12.9352,
      lng: 77.6245,
      pricePerHour: 3.75,
      dailyMax: 20.0,
      openTime: '06:00',
      closeTime: '00:00',
      is24Hours: false,
      isOpen: true,
      vehicleTypes: ['Car', 'SUV', 'EV', 'Motorcycle'],
      amenities: [
        'Rooftop Scenic Deck',
        'Elevator Access',
        'EV Charging',
        '24/7 CCTV',
        'Restrooms'
      ],
      image: 'https://images.pexels.com/photos/16551615/pexels-photo-16551615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      gallery: [
        'https://images.pexels.com/photos/16551615/pexels-photo-16551615.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
      ],
      description:
        'Busy commercial parking structure serving Koramangala shopping and dining streets, offering covered lower decks and an open-air rooftop deck.',
      zoneConfigs: [
        {
          code: 'A',
          name: 'Deck 1 — Promenade Level',
          level: 'D1',
          covered: true,
          count: 18,
          occupiedIndices: [1, 2, 4, 5, 6, 8, 9, 10, 12, 13, 14, 16, 18],
          reservedIndices: [3, 7, 15],
          evIndices: [11, 17]
        },
        {
          code: 'B',
          name: 'Deck 2 — Rooftop',
          level: 'Roof',
          covered: false,
          count: 12,
          occupiedIndices: [1, 3, 5, 7, 9, 11],
          reservedIndices: [2, 8],
          evIndices: []
        }
      ]
    },
    {
      id: 'loc-civic-indoor',
      name: 'Whitefield Tech Park Underground Garage',
      facilityType: 'Indoor Garage',
      zone: 'Whitefield – East Bengaluru',
      address: 'ITPL Main Road, Whitefield, Bengaluru, Karnataka 560066',
      distanceKm: 0.9,
      lat: 12.9698,
      lng: 77.7500,
      pricePerHour: 4.0,
      dailyMax: 22.0,
      openTime: '06:00',
      closeTime: '22:00',
      is24Hours: false,
      isOpen: true,
      vehicleTypes: ['Car', 'SUV', 'EV'],
      amenities: [
        'Climate Protected',
        'Elevator Access',
        'Security Desk',
        'Accessible Bays',
        'Contactless Exit'
      ],
      image: 'https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      gallery: [
        'https://images.pexels.com/photos/13228282/pexels-photo-13228282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/388829/pexels-photo-388829.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/11873083/pexels-photo-11873083.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
      ],
      description:
        'Bright, well-ventilated indoor parking facility serving Whitefield tech park campuses, ITPL offices, and business visitors.',
      zoneConfigs: [
        {
          code: 'A',
          name: 'Zone A — Civic Hall Access',
          level: 'P1',
          covered: true,
          count: 18,
          occupiedIndices: [1, 3, 4, 6, 8, 10, 11, 13, 15, 16],
          reservedIndices: [2, 14],
          evIndices: [5, 12]
        },
        {
          code: 'B',
          name: 'Zone B — East Wing',
          level: 'P1',
          covered: true,
          count: 12,
          occupiedIndices: [2, 5, 8, 10],
          reservedIndices: [4, 9],
          evIndices: []
        }
      ]
    },
    {
      id: 'loc-express-canopy',
      name: 'Electronic City Express Covered Lot',
      facilityType: 'Covered Canopy Lot',
      zone: 'Electronic City – South Bengaluru',
      address: 'Hosur Road, Electronic City, Bengaluru, Karnataka 560100',
      distanceKm: 3.4,
      lat: 12.8452,
      lng: 77.6602,
      pricePerHour: 2.0,
      dailyMax: 10.0,
      openTime: '00:00',
      closeTime: '23:59',
      is24Hours: true,
      isOpen: true,
      vehicleTypes: ['Car', 'SUV', 'Motorcycle'],
      amenities: [
        'Weather Canopies',
        '24/7 Shuttle Stop',
        '24/7 CCTV',
        'Oversized SUV Bays',
        'Automated Gate'
      ],
      image: 'https://images.pexels.com/photos/14833543/pexels-photo-14833543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      gallery: [
        'https://images.pexels.com/photos/14833543/pexels-photo-14833543.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/5083116/pexels-photo-5083116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        'https://images.pexels.com/photos/15216662/pexels-photo-15216662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
      ],
      description:
        'High-capacity covered canopy parking lot on Hosur Road designed for Electronic City commuters and long-stay tech park employees seeking budget-friendly protection.',
      zoneConfigs: [
        {
          code: 'A',
          name: 'Canopy Row A',
          level: 'Ground',
          covered: true,
          count: 18,
          occupiedIndices: [2, 7, 13],
          reservedIndices: [4],
          evIndices: []
        },
        {
          code: 'B',
          name: 'Canopy Row B',
          level: 'Ground',
          covered: true,
          count: 18,
          occupiedIndices: [5, 10, 16],
          reservedIndices: [8, 12],
          evIndices: []
        }
      ]
    }
  ];

  /* 3. ParkingSlots (normalized relational table + attached per location for convenience) */
  const PARKING_SLOTS = [];

  PARKING_LOCATIONS.forEach((loc) => {
    const locationSlots = [];
    loc.zoneConfigs.forEach((zone) => {
      for (let i = 1; i <= zone.count; i++) {
        const num = String(i).padStart(2, '0');
        const code = `${zone.code}${num}`;
        let status = 'available';
        if (zone.occupiedIndices.includes(i)) {
          status = 'occupied';
        } else if (zone.reservedIndices.includes(i)) {
          status = 'reserved';
        }

        const assignedType =
          zone.evIndices && zone.evIndices.includes(i)
            ? 'EV'
            : loc.vehicleTypes[(i + zone.code.charCodeAt(0)) % loc.vehicleTypes.length];

        const slotRecord = {
          id: `${loc.id}-${code}`,
          slot_id: `${loc.id}-${code}`,
          location_id: loc.id,
          code,
          slot_code: code,
          zone: zone.name,
          level: zone.level,
          status, // 'available' | 'occupied' | 'reserved'
          vehicleType: assignedType,
          vehicle_type: assignedType,
          pricePerHour: assignedType === 'EV' ? Number((loc.pricePerHour + 1).toFixed(2)) : loc.pricePerHour,
          covered: zone.covered
        };

        PARKING_SLOTS.push(slotRecord);
        locationSlots.push(slotRecord);
      }
    });
    loc.slots = locationSlots;
    loc.total_capacity = locationSlots.length;
  });

  /* 5. Bookings & 6. Payments (initial empty browser-state collections; persisted in localStorage) */
  const BOOKINGS = [];
  const PAYMENTS = [];

  global.ParkEaseData = {
    DEMO_STATS,
    USERS,
    VEHICLES,
    PARKING_LOCATIONS,
    PARKING_SLOTS,
    BOOKINGS,
    PAYMENTS
  };
})(window);
