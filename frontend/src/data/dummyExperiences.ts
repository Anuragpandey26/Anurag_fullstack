// src/data/dummyData.ts
import type { Experience } from '../types';

export const experiences: Experience[] = [
  // 1. Kayaking
  {
    id: '1',
    title: 'Kayaking',
    location: 'Udipi, Karnataka',
    price: 999,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    availableDates: ['2025-10-22', '2025-10-23', '2025-10-24', '2025-10-25', '2025-10-26'],
    slots: {
      '2025-10-22': [
        { time: '07:00 am', available: 4, total: 5 },
        { time: '09:00 am', available: 2, total: 5 },
        { time: '11:00 am', available: 5, total: 5 },
        { time: '1:00 pm', available: 0, total: 5 }
      ],
      '2025-10-23': [
        { time: '07:00 am', available: 3, total: 5 },
        { time: '09:00 am', available: 1, total: 5 },
        { time: '11:00 am', available: 4, total: 5 }
      ],
      '2025-10-24': [
        { time: '07:00 am', available: 5, total: 5 },
        { time: '09:00 am', available: 5, total: 5 }
      ],
      '2025-10-25': [
        { time: '11:00 am', available: 2, total: 5 }
      ],
      '2025-10-26': [
        { time: '1:00 pm', available: 0, total: 5 }
      ]
    }
  },

  // 2. Nandi Hills Sunrise
  {
    id: '2',
    title: 'Nandi Hills Sunrise',
    location: 'Bangalore',
    price: 899,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    availableDates: ['2025-10-22', '2025-10-23', '2025-10-24'],
    slots: {
      '2025-10-22': [
        { time: '05:00 am', available: 8, total: 10 },
        { time: '05:30 am', available: 3, total: 10 }
      ],
      '2025-10-23': [
        { time: '05:00 am', available: 2, total: 10 }
      ],
      '2025-10-24': [
        { time: '05:30 am', available: 0, total: 10 }
      ]
    }
  },

  // 3. Boat Cruise
  {
    id: '3',
    title: 'Boat Cruise',
    location: 'Sunderban',
    price: 999,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    availableDates: ['2025-10-22'],
    slots: {
      '2025-10-22': [
        { time: '10:00 am', available: 6, total: 8 },
        { time: '2:00 pm', available: 1, total: 8 }
      ]
    }
  },

  // 4. Bungee Jumping
  {
    id: '4',
    title: 'Bungee Jumping',
    location: 'Manali',
    price: 999,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    availableDates: ['2025-10-22'],
    slots: {
      '2025-10-22': [
        { time: '09:00 am', available: 0, total: 4 },
        { time: '11:00 am', available: 2, total: 4 }
      ]
    }
  },

  // 5. Coffee Trail
  {
    id: '5',
    title: 'Coffee Trail',
    location: 'Coorg',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    description: 'Curated small-group experience. Certified guide. Safety first with gear included.',
    availableDates: ['2025-10-22'],
    slots: {
      '2025-10-22': [
        { time: '08:00 am', available: 5, total: 6 }
      ]
    }
  },

  // 6. Paragliding Adventure
  {
    id: '6',
    title: 'Paragliding Adventure',
    location: 'Bir Billing, Himachal',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
    description: 'Soar above the Himalayas with certified tandem pilots. Includes gear, briefing, and GoPro footage.',
    availableDates: ['2025-10-22', '2025-10-23', '2025-10-24'],
    slots: {
      '2025-10-22': [
        { time: '09:00 am', available: 3, total: 6 },
        { time: '11:00 am', available: 1, total: 6 },
        { time: '2:00 pm', available: 0, total: 6 }
      ],
      '2025-10-23': [
        { time: '09:00 am', available: 5, total: 6 },
        { time: '11:00 am', available: 4, total: 6 }
      ],
      '2025-10-24': [
        { time: '2:00 pm', available: 2, total: 6 }
      ]
    }
  },

  // 7. Desert Night Safari
  {
    id: '7',
    title: 'Desert Night Safari',
    location: 'Jaisalmer, Rajasthan',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    description: 'Camel ride, folk music, dinner under the stars. Luxury tents with AC and private bath.',
    availableDates: ['2025-10-22', '2025-10-23'],
    slots: {
      '2025-10-22': [
        { time: '4:00 pm', available: 7, total: 12 },
        { time: '5:00 pm', available: 3, total: 12 }
      ],
      '2025-10-23': [
        { time: '4:00 pm', available: 0, total: 12 },
        { time: '5:00 pm', available: 5, total: 12 }
      ]
    }
  },

  // 8. Scuba Diving
  {
    id: '8',
    title: 'Scuba Diving',
    location: 'Havelock Island, Andamans',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
    description: 'PADI-certified dive with marine life. Includes equipment, boat transfer, and underwater photos.',
    availableDates: ['2025-10-22', '2025-10-23', '2025-10-24', '2025-10-25'],
    slots: {
      '2025-10-22': [
        { time: '08:00 am', available: 2, total: 4 },
        { time: '10:00 am', available: 0, total: 4 }
      ],
      '2025-10-23': [
        { time: '08:00 am', available: 4, total: 4 },
        { time: '10:00 am', available: 3, total: 4 }
      ],
      '2025-10-24': [
        { time: '08:00 am', available: 1, total: 4 }
      ],
      '2025-10-25': [
        { time: '10:00 am', available: 0, total: 4 }
      ]
    }
  }
];