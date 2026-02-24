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
    averagePricePerPerson: '₹200 - ₹400'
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
    averagePricePerPerson: '₹200 - ₹400'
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
    averagePricePerPerson: '₹200 - ₹400'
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
    averagePricePerPerson: '₹200 - ₹400'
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
    averagePricePerPerson: '₹200 - ₹400'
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
    averagePricePerPerson: '₹200 - ₹400'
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
    averagePricePerPerson: '₹200 - ₹400'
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
    averagePricePerPerson: '₹200 - ₹400'
  }
]

