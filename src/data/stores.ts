export interface Store {
  id: string
  name: string
  address: string
  city: string
  phone: string
  lat: number
  lng: number
  hours?: string
  averagePricePerPerson?: string
  images?: string[]
  menuUrl?: string
}

export const stores: Store[] = [
  {
    id: '1',
    name: 'Yelahanka',
    address: '4HW3+FX8 Apex Arena Premises, Yelahanka RTO Office Rd, Yeddyurappa Nagar, Singanayakanahalli, Bengaluru, Karnataka 560119',
    city: 'Bangalore',
    phone: '+91 80 1234 5678',
    lat: 13.1461875,
    lng: 77.5549375,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/Yelahanka/IMG_20250929_173050.webp',
      '/assets/Outlet Images/Yelahanka/WhatsApp Image 2026-03-11 at 16.15.04.webp',
      '/assets/Outlet Images/Yelahanka/WhatsApp Image 2026-03-11 at 16.15.07.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '2',
    name: 'Kalyan Nagar',
    address: 'Besides Chai Sutta Bar, 6th A Main Rd, opposite CMR University, II Block, HRBR Layout, Kalyan Nagar, Bengaluru, Karnataka 560043',
    city: 'Bangalore',
    phone: '+91 80 1234 5679',
    lat: 13.0195671,
    lng: 77.6428448,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/Kalyan Nagar/20250825_205033.webp',
      '/assets/Outlet Images/Kalyan Nagar/20250825_205037.webp',
      '/assets/Outlet Images/Kalyan Nagar/IMG_20250719_140025.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '3',
    name: 'Indiranagar',
    address: '45, 17th A Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560008',
    city: 'Bangalore',
    phone: '+91 80 1234 5680',
    lat: 12.9630274,
    lng: 77.6422255,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/Indiranagar/20251208_200314.webp',
      '/assets/Outlet Images/Indiranagar/IMG_20250802_195512.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '4',
    name: 'Jayanagar',
    address: 'Rs, Besides Yumm Bites.12, Shop No. 2, 10th D Main Road, 32nd D Cross Rd, 4th T Block East, 4th Block, Jayanagar, Bengaluru, Karnataka 560011',
    city: 'Bangalore',
    phone: '+91 80 1234 5681',
    lat: 12.9273134,
    lng: 77.5859736,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/Jayanagar/IMG_20251024_183710.webp',
      '/assets/Outlet Images/Jayanagar/IMG_20251105_182445.webp',
      '/assets/Outlet Images/Jayanagar/IMG_20251105_182519.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '5',
    name: 'Koramangala',
    address: '507, 17th Main, 6th Cross Rd, 6th Block, Koramangala, Bengaluru, Karnataka 560095',
    city: 'Bangalore',
    phone: '+91 80 1234 5682',
    lat: 12.9370182,
    lng: 77.6246977,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/Koramangala/IMG_20251114_194121.webp',
      '/assets/Outlet Images/Koramangala/20251221_150451.webp',
      '/assets/Outlet Images/Koramangala/IMG_20251220_122454.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '6',
    name: 'HSR Layout',
    address: 'BBMP South, 381, 15th Cross, 19th Main, HSR Layout, Sector 04, Bommanahalli, Bengaluru, Karnataka 560102',
    city: 'Bangalore',
    phone: '+91 80 1234 5683',
    lat: 12.9136598,
    lng: 77.6435646,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/HSR Layout/20251221_150451.webp',
      '/assets/Outlet Images/HSR Layout/IMG_20251220_122454.webp',
      '/assets/Outlet Images/HSR Layout/IMG_20251220_123021.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '7',
    name: 'Whitefield',
    address: 'Little India Food Court, Whitefield Main Rd, Prasanth Layout, Whitefield, Bengaluru, Karnataka 560066',
    city: 'Bangalore',
    phone: '+91 80 1234 5684',
    lat: 12.9698,
    lng: 77.7499,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/outlet-images/8adddc3a-48bd-49ff-8914-e743c3c45948.jpeg'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '8',
    name: 'BTM Layout',
    address: '10th Main Rd, opposite Bola\'s, Stage 2, BTM Layout 2nd Stage, BTM Layout, Bengaluru, Karnataka 560076',
    city: 'Bangalore',
    phone: '+91 80 1234 5685',
    lat: 12.9140204,
    lng: 77.6079323,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/BTM Layout/IMG20260227185912.webp',
      '/assets/Outlet Images/BTM Layout/IMG20260227185946.webp',
      '/assets/Outlet Images/BTM Layout/IMG20260227190111.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  },
  {
    id: '9',
    name: 'Sahakar Nagar',
    address: 'First Floor No.52, Saxena complex, Kodigehalli Main Rd, Defence Layout, Sahakar Nagar, Bengaluru, Karnataka 560092',
    city: 'Bangalore',
    phone: '+91 80 1234 5686',
    lat: 13.0621,
    lng: 77.5807,
    hours: '11:00 AM - 11:00 PM',
    averagePricePerPerson: '₹200 - ₹400',
    images: [
      '/assets/Outlet Images/Jayanagar/IMG_20251024_183710.webp',
      '/assets/Outlet Images/Koramangala/IMG_20251114_194121.webp',
      '/assets/Outlet Images/BTM Layout/IMG20260227185912.webp'
    ],
    menuUrl: 'https://drive.google.com/file/d/1d8It9vL4E6o66gTUcVfsCRAwGEgtLMJA/view?usp=drive_link'
  }
]

