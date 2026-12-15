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

  /* 2. ParkingLocations */
  const PARKING_LOCATIONS = [
    {
      id: 'loc-central-plaza',
      name: 'Central Plaza Multi-Level Garage',
      facilityType: 'Multi-Level Garage',
      zone: 'Downtown Core',
      address: '210 N Harborview Blvd, Demo Metro District',
      distanceKm: 0.6,
      lat: 41.8858,
      lng: -87.6242,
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
      image: 'assets/images/parking-building-2.jpg',
      gallery: [
        'assets/images/parking-building-2.jpg',
        'assets/images/parking-indoor-1.jpg',
        'assets/images/hero-parking.jpg'
      ],
      description:
        'Flagship 6-level public parking structure situated in the Downtown Core (demonstration facility). Features wide turning lanes, LED bay guidance, and rapid pedestrian access to commercial plazas.',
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
      name: 'Innovation District Smart EV Deck',
      facilityType: 'Underground Smart Deck',
      zone: 'Tech District',
      address: '480 Innovation Pkwy, Demo Metro District',
      distanceKm: 1.4,
      lat: 41.8912,
      lng: -87.6328,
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
      image: 'assets/images/parking-indoor-1.jpg',
      gallery: [
        'assets/images/parking-indoor-1.jpg',
        'assets/images/hero-parking.jpg',
        'assets/images/parking-building-2.jpg'
      ],
      description:
        'Modern underground smart parking deck equipped with numbered bay guidance and dedicated Level 2 EV charging bays (demonstration facility).',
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
      name: 'Metro North Park & Ride Plaza',
      facilityType: 'Outdoor Transit Lot',
      zone: 'North Transit Hub',
      address: '905 Railside Ave, Demo Metro District',
      distanceKm: 2.3,
      lat: 41.8975,
      lng: -87.6195,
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
      image: 'assets/images/parking-outdoor-3.jpg',
      gallery: [
        'assets/images/parking-outdoor-3.jpg',
        'assets/images/parking-canopy-5.jpg',
        'assets/images/hero-parking.jpg'
      ],
      description:
        'Expansive surface Park & Ride facility connected directly to commuter rail platforms, ideal for affordable full-day public parking (demonstration facility).',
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
      name: 'Harborfront Waterfront Garage',
      facilityType: 'Waterfront Parking Deck',
      zone: 'Harborfront',
      address: '120 Pier Promenade, Demo Metro District',
      distanceKm: 1.9,
      lat: 41.8794,
      lng: -87.6148,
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
      image: 'assets/images/parking-harbor-6.jpg',
      gallery: [
        'assets/images/parking-harbor-6.jpg',
        'assets/images/parking-building-2.jpg',
        'assets/images/parking-indoor-1.jpg'
      ],
      description:
        'Public waterfront parking structure offering covered lower decks and an open-air rooftop deck overlooking the harbor promenade (demonstration facility).',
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
      name: 'Civic Center Underground Garage',
      facilityType: 'Indoor Garage',
      zone: 'Civic Square',
      address: '55 Municipal Plaza, Demo Metro District',
      distanceKm: 0.9,
      lat: 41.8824,
      lng: -87.6301,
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
      image: 'assets/images/hero-parking.jpg',
      gallery: [
        'assets/images/hero-parking.jpg',
        'assets/images/parking-indoor-1.jpg',
        'assets/images/parking-building-2.jpg'
      ],
      description:
        'Bright, well-ventilated indoor municipal parking facility serving city halls, public libraries, and auditorium visitors (demonstration facility).',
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
      name: 'Westgate Express Covered Lot',
      facilityType: 'Covered Canopy Lot',
      zone: 'Westgate Corridor',
      address: '1140 Westgate Terminal Rd, Demo Metro District',
      distanceKm: 3.4,
      lat: 41.8879,
      lng: -87.6442,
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
      image: 'assets/images/parking-canopy-5.jpg',
      gallery: [
        'assets/images/parking-canopy-5.jpg',
        'assets/images/parking-outdoor-3.jpg',
        'assets/images/hero-parking.jpg'
      ],
      description:
        'High-capacity covered canopy parking lot designed for commuters and long-stay travelers seeking budget-friendly protection (demonstration facility).',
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
