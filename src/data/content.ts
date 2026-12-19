export interface Agent {
  id: string;
  name: string;
  role: string;
  city: string;
  volume: string;
  deals: number;
  languages: string[];
  email: string;
  phone: string;
  initials: string;
  bio: string;
}

export const AGENTS: Agent[] = [
  {
    id: 'elena',
    name: 'Elena Vance',
    role: 'Managing Partner · Middle East',
    city: 'Dubai',
    volume: '$420M+',
    deals: 118,
    languages: ['English', 'French', 'Arabic'],
    email: 'elena.vance@aurelia-demo.com',
    phone: '+971 4 000 0192',
    initials: 'EV',
    bio: 'Advising sovereign buyers, architects, and private families on Dubai’s flagship waterfront and sky residences for over 14 years.',
  },
  {
    id: 'tariq',
    name: 'Tariq Al-Mansoor',
    role: 'Senior Private Client Advisor',
    city: 'Dubai',
    volume: '$285M+',
    deals: 94,
    languages: ['Arabic', 'English'],
    email: 'tariq@aurelia-demo.com',
    phone: '+971 4 000 0144',
    initials: 'TA',
    bio: 'Specialist in gated family villas, off-market acquisitions, and architectural estates across Dubai Hills and Palm Jumeirah.',
  },
  {
    id: 'claire',
    name: 'Claire Kensington',
    role: 'Director · Prime Central London',
    city: 'London',
    volume: '$510M+',
    deals: 86,
    languages: ['English', 'Italian'],
    email: 'claire@aurelia-demo.com',
    phone: '+44 20 0000 4410',
    initials: 'CK',
    bio: 'Trusted representative for heritage Mayfair townhouses, Belgravia penthouses, and discreet European relocation portfolios.',
  },
  {
    id: 'marcus',
    name: 'Marcus Sterling',
    role: 'Partner · New York Flagship',
    city: 'New York',
    volume: '$690M+',
    deals: 102,
    languages: ['English', 'Spanish'],
    email: 'marcus@aurelia-demo.com',
    phone: '+1 212 000 9821',
    initials: 'MS',
    bio: 'Leading trophy penthouse sales along Central Park and museum-grade cast-iron loft acquisitions in Tribeca.',
  },
  {
    id: 'mei',
    name: 'Mei-Ling Tan',
    role: 'Head of Private Estates · APAC',
    city: 'Singapore',
    volume: '$370M+',
    deals: 64,
    languages: ['English', 'Mandarin'],
    email: 'meiling@aurelia-demo.com',
    phone: '+65 6000 7721',
    initials: 'MT',
    bio: 'Advising regional founders and family offices on Good Class Bungalows and tropical architectural commissions.',
  },
  {
    id: 'arjun',
    name: 'Arjun Mehta',
    role: 'Director · South Asia',
    city: 'Mumbai',
    volume: '$240M+',
    deals: 79,
    languages: ['English', 'Hindi'],
    email: 'arjun@aurelia-demo.com',
    phone: '+91 22 0000 3318',
    initials: 'AM',
    bio: 'Curating sea-facing sky residences and legacy coastal estates across Worli, Malabar Hill, and South Mumbai.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Aurelia curated three off-market residences before our plane even landed in Dubai. Every viewing felt calm, unhurried, and extraordinarily well-informed.',
    author: 'Henrik & Sofia Lindqvist',
    title: 'Private Buyers · Stockholm & Dubai',
  },
  {
    quote:
      'Their presentation elevated our townhouse into an international campaign. We closed above guidance within five weeks with zero public friction.',
    author: 'Victoria H.',
    title: 'Property Seller · Mayfair, London',
  },
  {
    quote:
      'As a family office acquiring across New York, Singapore, and Mumbai, having one discreet advisory desk with real data clarity is invaluable.',
    author: 'Rohan Kulkarni',
    title: 'Managing Director · Private Capital',
  },
];

export const INSIGHTS = [
  {
    id: 1,
    category: 'Market Report',
    date: 'Q4 2026',
    title: 'The Quiet Rise of Branded Coastal Estates',
    excerpt: 'Why ultra-prime buyers are prioritizing architectural privacy, wellness infrastructure, and turnkey hospitality over scale alone.',
    image: '/assets/villa.jpg',
    readTime: '6 min read',
  },
  {
    id: 2,
    category: 'Architecture',
    date: 'November 2026',
    title: 'Designing for Light: Glass, Travertine & Horizon Lines',
    excerpt: 'Inside five contemporary residences shaping the new global language of calm, tactile luxury across Dubai and Singapore.',
    image: '/assets/interior.jpg',
    readTime: '5 min read',
  },
  {
    id: 3,
    category: 'Global Mobility',
    date: 'October 2026',
    title: 'Five Cities Leading Cross-Border Residential Demand',
    excerpt: 'Comparing yields, residency pathways, and long-term capital preservation across Dubai, London, New York, Singapore, and Mumbai.',
    image: '/assets/marina.jpg',
    readTime: '7 min read',
  },
];

export const OFFICES = [
  {
    city: 'Dubai',
    address: 'Level 32, Gate Village 8, DIFC, Dubai, UAE',
    phone: '+971 4 000 0100',
    email: 'dubai@aurelia-demo.com',
    hours: 'Mon – Sat · 9:00 AM – 7:00 PM GST',
    coords: { x: 63, y: 49 },
  },
  {
    city: 'London',
    address: '24 Mount Street, Mayfair, London W1K 2TH',
    phone: '+44 20 0000 4400',
    email: 'london@aurelia-demo.com',
    hours: 'Mon – Fri · 9:00 AM – 6:30 PM GMT',
    coords: { x: 48, y: 31 },
  },
  {
    city: 'New York',
    address: '712 Fifth Avenue, Floor 41, New York, NY 10019',
    phone: '+1 212 000 9800',
    email: 'ny@aurelia-demo.com',
    hours: 'Mon – Fri · 9:00 AM – 6:00 PM EST',
    coords: { x: 25, y: 37 },
  },
  {
    city: 'Singapore',
    address: '10 Marina Boulevard, Tower 2, Singapore 018983',
    phone: '+65 6000 7700',
    email: 'sg@aurelia-demo.com',
    hours: 'Mon – Fri · 9:00 AM – 6:30 PM SGT',
    coords: { x: 78, y: 63 },
  },
  {
    city: 'Mumbai',
    address: 'One Lodha Place, Senapati Bapat Marg, Worli, Mumbai 400013',
    phone: '+91 22 0000 3300',
    email: 'mumbai@aurelia-demo.com',
    hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
    coords: { x: 70, y: 53 },
  },
];
