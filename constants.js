export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' }
]

export const FEATURES = [
  {
    icon: '✓',
    title: 'Premium Quality Assurance',
    description: 'Every machine is inspected before delivery to ensure zero downtime.'
  },
  {
    icon: '⏰',
    title: 'Flexible Rental Terms',
    description: 'Hourly, daily, and seasonal rentals for your budget.'
  },
  {
    icon: '🎯',
    title: 'Expert Operational Support',
    description: 'Get on-field guidance and 24/7 support from certified experts.'
  }
]

export const MACHINERY = [
  {
    id: 1,
    name: 'John Deere 5310',
    price: '₹800/hr',
    category: 'tractor',
    image: '/assets/images/tractor.jpg',
    specs: ['75 HP', '4WD', 'Power Steering']
  },
  {
    id: 2,
    name: 'Paddy Harvester',
    price: '₹2500/hr',
    category: 'harvester',
    image: '/assets/images/harvester.jpg',
    specs: ['4.5 ft cutting width', '60 HP', 'GPS enabled']
  },
  {
    id: 3,
    name: 'Rotavator 6ft',
    price: '₹300/hr',
    category: 'implement',
    image: '/assets/images/rotavator.jpg',
    specs: ['6 ft width', 'Heavy duty', 'Tractor mounted']
  }
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ramakrishna Reddy',
    role: 'Farmer, Guntur',
    quote: 'Tirumala Agro\'s service is impeccable. The harvester was in excellent condition and saved me significant time.',
    rating: 5
  },
  {
    id: 2,
    name: 'Suresh Babu',
    role: 'Organic Cultivator',
    quote: 'Professional team and reasonable rates. I rely on their tractors for all my seasonal plowing needs.',
    rating: 5
  }
]

export const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://facebook.com', icon: 'facebook' },
  { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' }
]

export const CONTACT_INFO = {
  address: 'Guntur, Andhra Pradesh, India',
  phone: ['+91 123 456 7890', '+91 987 654 3210'],
  email: ['info@tirumalaagro.com', 'support@tirumalaagro.com'],
  hours: {
    weekdays: '8:00 AM - 8:00 PM',
    sunday: '10:00 AM - 4:00 PM'
  }
}