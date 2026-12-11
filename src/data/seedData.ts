import type {
  ActivityItem,
  Animal,
  Appointment,
  FarmNotification,
  FarmProfile,
  FinanceEntry,
  MonthlyMilkPoint,
  Veterinarian,
} from '../types/bioherd';

export const STITCH_IMAGES = {
  heroFarmerCattle:
    'https://lh3.googleusercontent.com/aida/ALJJyrDXMxkLu7P2NCJ3PDpyB_04bPsYuJ5hnPKYvw-6jVODCU4rOV5HJshzJ3o-ASFgTZOc6sb9HWk9_Yf8onBxrEnXrm7a2u_zZZcVTsGPIPduFeMD30fuWiaCpxO-cP4DKTisYJCLGkmpSZrewb6MDz1_JNQ9S86Z3V8BYwAJT70QJE04hWU9unH6M69yEwUWnfQoP1n2ZISSjgvBQgwNxL47AiX9tW1H_yJq3IzN1FeFQ-O_kl6gN0CARTk9TNI',
  vetServiceBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrCdN4DH5gczK74mSl6jmzF7Gi17YZeuwf04Af0IrGH1YeUvq02LS1xApNz1pxVknecc1fHOJnrYZvl4Wc1w4dx1l86Ngz96khg6nmHzOyqenm53QE0cxmNNflxMqkzgK8HOp4A87S8oTp0R2D59mTsjpQdwRgReeuf5-o7wlizygvxcqN_HiwpLuwUYIfhOwZlIZVazD8ey9LkhgzpxQkDz6P8ha37w1UN6dMRiySupp2Ql_m-0n9JyvvTQ4Q',
  farmerAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrAX-6V80S3bGZXJ7LTZMjT_eF5OZ_7w2804IvONa3BCy96GU7YhX9twUxXK7wfXbglV6CGzdvX7_3IHzCrgyIE7yojQNpROAMOcEqlp1vbYfpMX2gZij_XU55i5bMDfjqu7Jue7-pU4QLhI-GDufHzkysalNPijgjRjiqibwuUiDBwwNakCDH7TVjdT53d39ibc2h4yrD66RRRB6znPOSvCffkjPrWHso6RnRGxIWFpTrWP0CUcnh3W',
  vetDrRahman:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmNGrBlftBFGK1uVomTeY6yG87p0aQ1TQ7i4EQGKHRp0eQgz1d2pHW8qudoTuQYVDj_V5c8wHU9hwzr6iBGB8DpfIp0oO-BtXuo3NnTPTI5Tl6k136X8_G8FJFEEF0vvhuZExBJ4_FEBi0AA7QyLF5jVGvGoKn1aadwqBhsOkOHOpitQPzce0mgygWrNsDy50zlsJRRG4DTSeKYODTrKgxBuEidwrEUA22rwjXKXIDtnyXGyJ2jpZd',
  vetDrNusrat:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2hqpwxlo8c4yCmAISzUUlU51-1Iid4NoCyOUvFk0RoZgOHB7Ae5zwk1F_h8Okj-yd3EG-tUe7CiakzsQDwWRfR8bX2GV5qMYIAd3-iPTSGfLCgRlTSa3fr2nRLLGq-tdopyIQu6_z1xOK3ZSzHjo-fXWLE-Z1blnq4sbmf7QGbTZKEQzP6BuJqG2GlzGNYoRDtTejlrnaYEkT6o6dI_sdcCedmasRP1ZKeIKLoLzYzmyW8ansN5ep',
  vetDrKamrul:
    'https://lh3.googleusercontent.com/aida/ALJJyrAPQ_b_70p7RSnV3aHl8A3399whgVkX-X9myRej0KnQ2BwCwwFHV5LzkyAavYf2tzJcYBnRIw1vF0_ENAGwEiO4FfecSlJWYayo0Qh7GHNmpxH_JoZ8g1Tp9bfyX6iKDAfPuN767htzofOOxkXTlPk9RkFUF7aeTImSdUYgDUWC9c5UBDQ9Gxi2upKlQ95-FUu25HNrfRjnya94oouKyy8FcU0AJbmLmzOYcTGGrmLMRtbgTj8Cngw',
  cowRani:
    'https://lh3.googleusercontent.com/aida/ALJJyrBco1uKmrCorveTeDN0InHhZCto-4hEBFy-kVmQb8ohUR2sKkge_j9fWyvkoaE2DrzABL-AgAZOCKmbTls9UGbs8FbUW3obKwPFmrdX_ppvxb435OXhvDkxU1hVAI6QEpDrfE3glCBIcxzpPu2diMfpp2CThIV89OMhXIPC3LQ9piyprhzJQwpQAvZWVvdPkF4I73Cv4oVUURYMQ24WEzzauAFsj_NT_bh81aI0RJGcSyM',
  cowLalbagh:
    'https://lh3.googleusercontent.com/aida/ALJJyrCCJSRSQK5LCEiSjLJZpsd5EwNSdqJ2gMzjCyeVOeJuX3oNNWAQXB8tGWZnBB_Li_bXuiihN_UhB9j9yWU1VfF1tPchhgwIdUMeNAxXESEuxmh0_qhMWQPIHCG1POurbpAYX1TJz6x94sMqjIq6dTlhI2NRXmywyKfdzKbMRn2q3Ev-NEoNSlmEVJrNz3I3lRAtrGdOnLhwNL7l8LOsUpwB0Q7dEhZvMXbQhnd0ioEenzScpYpO',
  goatJamuna:
    'https://lh3.googleusercontent.com/aida/ALJJyrBOMGTFy57IeAO2IzS75rrG69unChPHm4VkyBXZ_Kp6EdZLXR5yfV3E4vbrysYbiEi5UDzhjs2nP3gOMIrXTYINE56KdugZtACdi1bPa3ufc4Yff_mA3Mo-D6HUM4SI5fGCiO_AmmKoY_FRLfn3QUFkrY60amRFq32AGlHmjUV2q_HAkHgLI601zux9Na3lsd9zOhLjweLyI6QNRDisdKX3VX8Ot0qLLFlP7DHDO0AKvNXxKySS',
  cowPadma:
    'https://lh3.googleusercontent.com/aida/ALJJyrD-qwWINr42FDcdAmREztEDZyAOBjczywKOzukTtTvdhSpy92OJ55X-gUExEhpfPaLH9KxQVwVWEIsKfC-bZwNn9KGzZuuF2Q8hpmgAQqHbo48mREkXuzdjFNJ1dro36cn_gyl-BkRg8yK0N705YTepiTLnYBE7jLtNixILHmwBFa4kXbvB6u3jSuYc3Sl1bWdpwJSIN318yWz2nt9qPHgkqLGyj_gAACD2iDPxY718tvzD4g',
};

export const INITIAL_FARM_PROFILE: FarmProfile = {
  farmName: 'Gazipur Dairy & Agro',
  ownerName: 'Karim Uddin',
  ownerRole: 'Farm Owner',
  district: 'Gazipur Sadar, Dhaka',
  phone: '+880 1711-004820',
  email: 'karim.uddin@gazipuragro.com.bd',
};

// Baseline commercial herd counts outside the 6 featured individual profiles
// so initial KPI totals faithfully match the Stitch dashboard (48 total, 43 healthy, 5 attention).
export const HERD_BASELINE_OFFSET = {
  bySpecies: {
    Cow: 25, // + 3 featured cows = 28 (58%)
    Goat: 13, // + 1 featured goat = 14 (29%)
    Buffalo: 3, // + 1 featured buffalo = 4 (8%)
    Sheep: 1, // + 1 featured sheep = 2 (5%)
  },
  healthy: 38, // + 5 healthy featured = 43
  attention: 4, // + 1 attention featured = 5
  extraUpcomingVaccines: 2,
};

export const INITIAL_ANIMALS: Animal[] = [
  {
    id: 'rani',
    tagId: 'BH-1042',
    name: 'Rani',
    species: 'Cow',
    breed: 'Holstein Friesian',
    age: '3y 4m',
    gender: 'Female',
    weightKg: 410,
    milkYieldLPerDay: 18.5,
    status: 'Healthy',
    shedLocation: 'Shed A, Stall 04',
    imageUrl: STITCH_IMAGES.cowRani,
    vaccinations: [
      {
        id: 'vac-1',
        vaccine: 'FMD (Foot & Mouth)',
        dateGiven: '14 Jun 2026',
        nextDue: '14 Dec 2026',
        status: 'Due Soon',
        assignedVet: 'Dr. Tariqur Rahman',
      },
      {
        id: 'vac-2',
        vaccine: 'Anthrax Vaccine',
        dateGiven: '02 Apr 2026',
        nextDue: '02 Apr 2027',
        status: 'Completed',
        assignedVet: 'Dr. Tariqur Rahman',
      },
      {
        id: 'vac-3',
        vaccine: 'Black Quarter (BQ)',
        dateGiven: '18 Jan 2026',
        nextDue: '18 Jan 2027',
        status: 'Completed',
        assignedVet: 'Dr. Nusrat Jahan',
      },
    ],
    medicalNotes: [
      {
        id: 'note-1',
        title: 'Routine Lactation Checkup',
        date: '22 Nov 2026',
        vetName: 'Dr. Tariqur Rahman',
        summary:
          'Normal body temperature (101.4°F). Recommended 60g daily mineral mixture supplement to sustain 18.5 L/day yield.',
      },
      {
        id: 'note-2',
        title: 'Deworming Treatment',
        date: '05 Sep 2026',
        vetName: 'Dr. Nusrat Jahan',
        summary:
          'Administered oral albendazole bolus. Follow-up fecal check clear.',
      },
    ],
  },
  {
    id: 'lalbagh',
    tagId: 'BH-1056',
    name: 'Lalbagh',
    species: 'Cow',
    breed: 'Red Chittagong',
    age: '2y 8m',
    gender: 'Female',
    weightKg: 265,
    milkYieldLPerDay: 7.2,
    status: 'Attention',
    shedLocation: 'Shed A, Stall 09',
    imageUrl: STITCH_IMAGES.cowLalbagh,
    vaccinations: [
      {
        id: 'vac-4',
        vaccine: 'FMD Booster',
        dateGiven: '20 May 2026',
        nextDue: '20 Nov 2026',
        status: 'Completed',
        assignedVet: 'Dr. Tariqur Rahman',
      },
      {
        id: 'vac-5',
        vaccine: 'HS (Hemorrhagic Septicemia)',
        dateGiven: '11 Jul 2026',
        nextDue: '19 Dec 2026',
        status: 'Scheduled',
        assignedVet: 'Dr. Tariqur Rahman',
      },
    ],
    medicalNotes: [
      {
        id: 'note-3',
        title: 'Mild Fever & Reduced Appetite',
        date: '10 Dec 2026',
        vetName: 'Dr. Tariqur Rahman',
        summary:
          'Temperature recorded at 103.2°F. On-farm physical examination scheduled for 12 Dec 10:00 AM. Maintain hydration and electrolytes.',
      },
    ],
  },
  {
    id: 'jamuna',
    tagId: 'BH-1088',
    name: 'Jamuna',
    species: 'Goat',
    breed: 'Black Bengal Goat',
    age: '1y 6m',
    gender: 'Female',
    weightKg: 24,
    milkYieldLPerDay: 1.4,
    status: 'Healthy',
    shedLocation: 'Goat Pen B, Bay 02',
    imageUrl: STITCH_IMAGES.goatJamuna,
    vaccinations: [
      {
        id: 'vac-6',
        vaccine: 'PPR Dose 2',
        dateGiven: '16 Jun 2026',
        nextDue: '16 Dec 2026',
        status: 'Scheduled',
        assignedVet: 'Dr. Nusrat Jahan',
      },
      {
        id: 'vac-7',
        vaccine: 'Goat Pox Vaccine',
        dateGiven: '12 Mar 2026',
        nextDue: '12 Mar 2027',
        status: 'Completed',
        assignedVet: 'Dr. Nusrat Jahan',
      },
    ],
    medicalNotes: [
      {
        id: 'note-4',
        title: 'Hoof Trimming & Coat Check',
        date: '18 Nov 2026',
        vetName: 'Dr. Nusrat Jahan',
        summary:
          'Healthy coat and normal weight gain (24 kg). Ready for PPR Dose 2 booster on 16 Dec.',
      },
    ],
  },
  {
    id: 'padma',
    tagId: 'BH-1019',
    name: 'Padma',
    species: 'Cow',
    breed: 'Sahiwal Cross',
    age: '4y 1m',
    gender: 'Female',
    weightKg: 385,
    milkYieldLPerDay: 14.2,
    status: 'Healthy',
    shedLocation: 'Shed B, Stall 01',
    imageUrl: STITCH_IMAGES.cowPadma,
    vaccinations: [
      {
        id: 'vac-8',
        vaccine: 'Anthrax Annual',
        dateGiven: '09 Dec 2025',
        nextDue: '09 Dec 2026',
        status: 'Overdue',
        assignedVet: 'Dr. Tariqur Rahman',
      },
      {
        id: 'vac-9',
        vaccine: 'FMD (Foot & Mouth)',
        dateGiven: '10 Aug 2026',
        nextDue: '10 Feb 2027',
        status: 'Completed',
        assignedVet: 'Dr. Tariqur Rahman',
      },
    ],
    medicalNotes: [
      {
        id: 'note-5',
        title: 'Mid-Lactation Nutrition Review',
        date: '02 Nov 2026',
        vetName: 'Dr. Kamrul Hasan',
        summary:
          'Balanced ration of 18 kg Napier grass and 5.5 kg dairy concentrate keeping milk fat at 4.6%.',
      },
    ],
  },
  {
    id: 'surma',
    tagId: 'BH-1064',
    name: 'Surma',
    species: 'Buffalo',
    breed: 'Murrah Cross Buffalo',
    age: '4y 6m',
    gender: 'Female',
    weightKg: 495,
    milkYieldLPerDay: 9.8,
    status: 'Healthy',
    shedLocation: 'Shed C, Stall 02',
    imageUrl: STITCH_IMAGES.cowPadma,
    vaccinations: [
      {
        id: 'vac-10',
        vaccine: 'HS (Hemorrhagic Septicemia)',
        dateGiven: '14 May 2026',
        nextDue: '14 May 2027',
        status: 'Completed',
        assignedVet: 'Dr. Tariqur Rahman',
      },
    ],
    medicalNotes: [
      {
        id: 'note-6',
        title: 'Seasonal Wallowing & Skin Check',
        date: '29 Oct 2026',
        vetName: 'Dr. Tariqur Rahman',
        summary:
          'Skin condition clear; mineral block intake optimal.',
      },
    ],
  },
  {
    id: 'meghna',
    tagId: 'BH-1091',
    name: 'Meghna',
    species: 'Sheep',
    breed: 'Bangladeshi Indigenous Sheep',
    age: '2y 0m',
    gender: 'Female',
    weightKg: 28,
    milkYieldLPerDay: 0.6,
    status: 'Healthy',
    shedLocation: 'Pen C, Bay 01',
    imageUrl: STITCH_IMAGES.goatJamuna,
    vaccinations: [
      {
        id: 'vac-11',
        vaccine: 'Enterotoxaemia (ET)',
        dateGiven: '19 Jun 2026',
        nextDue: '22 Dec 2026',
        status: 'Scheduled',
        assignedVet: 'Dr. Nusrat Jahan',
      },
    ],
    medicalNotes: [
      {
        id: 'note-7',
        title: 'Routine Parasite Screen',
        date: '15 Nov 2026',
        vetName: 'Dr. Nusrat Jahan',
        summary: 'No gastrointestinal parasites detected; grazing schedule maintained.',
      },
    ],
  },
];

export const VETERINARIANS: Veterinarian[] = [
  {
    id: 'vet-rahman',
    name: 'Dr. Tariqur Rahman',
    credentials: 'DVM, MS (Medicine)',
    institution: 'BAU Mymensingh',
    district: 'Gazipur Sadar',
    districtGroup: 'Gazipur & Dhaka North',
    specialization: 'Dairy Cattle Specialist',
    specializationGroup: 'Dairy Cattle Medicine',
    experienceYears: 11,
    rating: 4.9,
    reviewCount: 128,
    feeBdt: 500,
    availability: 'Available Today',
    availabilityTone: 'success',
    modesLabel: 'Gazipur Sadar · On-farm & Video',
    supportsOnFarm: true,
    supportsVideo: true,
    imageUrl: STITCH_IMAGES.vetDrRahman,
  },
  {
    id: 'vet-nusrat',
    name: 'Dr. Nusrat Jahan',
    credentials: 'DVM, PhD (Veterinary Surgery)',
    institution: 'CVASU',
    district: 'Savar & Gazipur',
    districtGroup: 'Gazipur & Dhaka North',
    specialization: 'Goat & Sheep Care',
    specializationGroup: 'Goat & Sheep Care',
    experienceYears: 8,
    rating: 4.8,
    reviewCount: 94,
    feeBdt: 450,
    availability: 'Available Today',
    availabilityTone: 'success',
    modesLabel: 'Savar & Gazipur · On-farm & Video',
    supportsOnFarm: true,
    supportsVideo: true,
    imageUrl: STITCH_IMAGES.vetDrNusrat,
  },
  {
    id: 'vet-kamrul',
    name: 'Dr. Kamrul Hasan',
    credentials: 'DVM, MS (Animal Nutrition)',
    institution: 'SAU',
    district: 'Dhaka Division',
    districtGroup: 'Bogura',
    specialization: 'Livestock Nutrition & Dairy',
    specializationGroup: 'Livestock Nutrition',
    experienceYears: 14,
    rating: 4.9,
    reviewCount: 210,
    feeBdt: 600,
    availability: 'Next Slot: Tomorrow',
    availabilityTone: 'warning',
    modesLabel: 'Dhaka Division · Video Consultation',
    supportsOnFarm: false,
    supportsVideo: true,
    imageUrl: STITCH_IMAGES.vetDrKamrul,
  },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    vetId: 'vet-rahman',
    vetName: 'Dr. Tariqur Rahman',
    feeBdt: 500,
    animalId: 'lalbagh',
    animalName: 'Lalbagh',
    animalTag: 'BH-1056',
    date: '2026-12-12',
    timeSlot: '10:00 AM – 10:30 AM',
    type: 'On-Farm Visit',
    symptoms: 'Mild fever checkup and reduced evening feed intake.',
    status: 'Confirmed',
    createdAt: '11 Dec 2026',
  },
];

export const INITIAL_MILK_PRODUCTION: MonthlyMilkPoint[] = [
  { month: 'Jul', liters: 1180 },
  { month: 'Aug', liters: 1210 },
  { month: 'Sep', liters: 1260 },
  { month: 'Oct', liters: 1310 },
  { month: 'Nov', liters: 1370 },
  { month: 'Dec', liters: 1420 },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Morning milk collection logged:',
    highlight: '46.5 L',
    timestamp: 'Today, 06:45 AM',
    kind: 'milk',
  },
  {
    id: 'act-2',
    title: 'Milk sale recorded:',
    highlight: '৳3,480',
    timestamp: 'Yesterday, 05:20 PM',
    kind: 'finance',
  },
];

export const INITIAL_FINANCE_ENTRIES: FinanceEntry[] = [
  {
    id: 'fin-1',
    date: '10 Dec 2026',
    type: 'Income',
    category: 'Milk Sales',
    description: '46.5 L raw milk supply to Gazipur Chilling Hub',
    amountBdt: 3480,
  },
  {
    id: 'fin-2',
    date: '09 Dec 2026',
    type: 'Expense',
    category: 'Concentrate Feed',
    description: '10 bags (500 kg) dairy ration & wheat bran',
    amountBdt: 14200,
  },
  {
    id: 'fin-3',
    date: '08 Dec 2026',
    type: 'Income',
    category: 'Milk Sales',
    description: '88.0 L morning & evening collection batch',
    amountBdt: 6600,
  },
  {
    id: 'fin-4',
    date: '06 Dec 2026',
    type: 'Expense',
    category: 'Veterinary & Vaccines',
    description: 'Mineral supplement mixture & FMD vaccine vials',
    amountBdt: 2850,
  },
  {
    id: 'fin-5',
    date: '04 Dec 2026',
    type: 'Income',
    category: 'Livestock Sale',
    description: 'Sale of 1 Black Bengal buck (BH-1033)',
    amountBdt: 16500,
  },
];

export const INITIAL_NOTIFICATIONS: FarmNotification[] = [
  {
    id: 'notif-1',
    title: 'Padma (BH-1019) Anthrax vaccine overdue',
    detail: 'Due date was 09 Dec 2026. Schedule booster immediately.',
    time: '2 hours ago',
    read: false,
    targetRoute: 'health-profile',
    animalId: 'padma',
  },
  {
    id: 'notif-2',
    title: 'Rani (BH-1042) FMD Booster due in 3 days',
    detail: 'Scheduled for 14 Dec 2026 with Dr. Tariqur Rahman.',
    time: '5 hours ago',
    read: false,
    targetRoute: 'health-profile',
    animalId: 'rani',
  },
  {
    id: 'notif-3',
    title: 'Vet checkup confirmed for Lalbagh',
    detail: 'Dr. Tariqur Rahman arriving tomorrow at 10:00 AM.',
    time: 'Yesterday',
    read: false,
    targetRoute: 'veterinary',
  },
];
