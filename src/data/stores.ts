export interface Store {
  id: string
  name: string
  address: string
  city: string
  phone: string
  lat: number
  lng: number
  hours?: string
}

export const stores: Store[] = [
  {
    id: '1',
    name: 'Boom Pizza - Yelahanka',
    address: '',
    city: 'Bangalore',
    phone: '',
    lat: 13.1461875,
    lng: 77.5549375,
    hours: '11:00 AM - 11:00 PM'
  },
  {
    id: '2',
    name: 'Boom Pizza - Kalyan Nagar',
    address: '',
    city: 'Bangalore',
    phone: '',
    lat: 13.0195671,
    lng: 77.6428448,
    hours: '11:00 AM - 11:00 PM'
  },
  {
    id: '3',
    name: 'Boom Pizza - Indiranagar',
    address: '',
    city: 'Bangalore',
    phone: '',
    lat: 12.9630274,
    lng: 77.6422255,
    hours: '11:00 AM - 11:00 PM'
  },
  {
    id: '4',
    name: 'Boom Pizza - Jayanagar',
    address: '',
    city: 'Bangalore',
    phone: '',
    lat: 12.9273134,
    lng: 77.5859736,
    hours: '11:00 AM - 11:00 PM'
  },
  {
    id: '5',
    name: 'Boom Pizza - Koramangala',
    address: '',
    city: 'Bangalore',
    phone: '',
    lat: 12.9370182,
    lng: 77.6246977,
    hours: '11:00 AM - 11:00 PM'
  },
  {
    id: '6',
    name: 'Boom Pizza - Bommanahalli',
    address: '',
    city: 'Bangalore',
    phone: '',
    lat: 12.9136598,
    lng: 77.6435646,
    hours: '11:00 AM - 11:00 PM'
  }
]

