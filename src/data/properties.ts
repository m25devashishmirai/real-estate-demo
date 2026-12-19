export type PropertyType = 'Villa' | 'Penthouse' | 'Apartment' | 'Townhouse' | 'Estate';
export type ListingMode = 'Buy' | 'Rent';
export type CityName = 'Dubai' | 'London' | 'New York' | 'Singapore' | 'Mumbai';
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'AED' | 'INR';
export type LanguageCode = 'EN' | 'FR' | 'AR';

export interface Property {
  id: number;
  title: string;
  city: CityName;
  country: string;
  neighborhood: string;
  type: PropertyType;
  mode: ListingMode;
  /** Base price in AED (preserved from original dataset for easy migration). Rent = annual AED. */
  priceAED: number;
  beds: number;
  baths: number;
  areaSqFt: number;
  yearBuilt: number;
  image: string;
  gallery: string[];
  tag: string;
  featured: boolean;
  has3DTour: boolean;
  features: string[];
  amenities: string[];
  description: string;
  agentId: string;
  coords: { x: number; y: number }; // percentage coords on stylized world/city map
  floorPlans: { label: string; area: string; summary: string }[];
}

export const EXCHANGE_RATES: Record<CurrencyCode, { rate: number; symbol: string; locale: string; label: string }> = {
  AED: { rate: 1, symbol: 'AED ', locale: 'en-AE', label: 'AED · Dirham' },
  USD: { rate: 0.2723, symbol: '$', locale: 'en-US', label: 'USD · Dollar' },
  EUR: { rate: 0.2512, symbol: '€', locale: 'de-DE', label: 'EUR · Euro' },
  GBP: { rate: 0.2145, symbol: '£', locale: 'en-GB', label: 'GBP · Pound' },
  INR: { rate: 22.85, symbol: '₹', locale: 'en-IN', label: 'INR · Rupee' },
};

export function formatPrice(priceAED: number, currency: CurrencyCode, mode?: ListingMode): string {
  const cfg = EXCHANGE_RATES[currency];
  const converted = Math.round(priceAED * cfg.rate);
  const formatted = converted.toLocaleString(cfg.locale);
  const suffix = mode === 'Rent' ? ' / yr' : '';
  return `${cfg.symbol}${formatted}${suffix}`;
}

export function formatCompactPrice(priceAED: number, currency: CurrencyCode): string {
  const cfg = EXCHANGE_RATES[currency];
  const value = priceAED * cfg.rate;
  if (currency === 'INR') {
    if (value >= 1e7) return `${cfg.symbol}${(value / 1e7).toFixed(1)} Cr`;
    return `${cfg.symbol}${(value / 1e5).toFixed(0)} L`;
  }
  if (value >= 1e6) return `${cfg.symbol}${(value / 1e6).toFixed(1)}M`;
  if (value >= 1e3) return `${cfg.symbol}${Math.round(value / 1e3)}K`;
  return `${cfg.symbol}${Math.round(value)}`;
}

// Placeholder media — swap files in /public/assets/ or replace with CDN URLs
const IMG = {
  hero: '/assets/hero.jpg',
  villa: '/assets/villa.jpg',
  marina: '/assets/marina.jpg',
  penthouse: '/assets/penthouse.jpg',
  townhouse: '/assets/townhouse.jpg',
  tower: '/assets/tower.jpg',
  interior: '/assets/interior.jpg',
};

export const PROPERTIES: Property[] = [
  // --- Original 6 Dubai listings migrated with all original IDs, prices, and features ---
  {
    id: 1,
    title: 'The Palmera Residence',
    city: 'Dubai',
    country: 'United Arab Emirates',
    neighborhood: 'Palm Jumeirah',
    type: 'Villa',
    mode: 'Buy',
    priceAED: 5600000,
    beds: 4,
    baths: 5,
    areaSqFt: 3850,
    yearBuilt: 2024,
    image: IMG.villa,
    gallery: [IMG.villa, IMG.interior, IMG.hero, IMG.penthouse],
    tag: 'Private Pool',
    featured: true,
    has3DTour: true,
    features: ['pool', 'garden', 'private', 'family', 'parking'],
    amenities: ['Infinity Pool', 'Private Beach Access', 'Smart Home OS', 'Landscaped Courtyard', '3-Car Garage', '24/7 Security'],
    description:
      'A contemporary villa concept with generous indoor-outdoor living, landscaped gardens and a private pool. Designed for relaxed family life and effortless entertaining on the crescent.',
    agentId: 'elena',
    coords: { x: 63, y: 49 },
    floorPlans: [
      { label: 'Ground Level', area: '2,250 sq ft', summary: 'Double-height salon, show kitchen, dining pavilion, guest suite, terrace & pool deck.' },
      { label: 'First Level', area: '1,600 sq ft', summary: 'Primary suite with skyline balcony, two en-suite bedrooms, private study & lounge.' },
    ],
  },
  {
    id: 2,
    title: 'Marina Skyline Apartment',
    city: 'Dubai',
    country: 'United Arab Emirates',
    neighborhood: 'Dubai Marina',
    type: 'Apartment',
    mode: 'Buy',
    priceAED: 1950000,
    beds: 2,
    baths: 2,
    areaSqFt: 1420,
    yearBuilt: 2023,
    image: IMG.marina,
    gallery: [IMG.marina, IMG.interior, IMG.tower],
    tag: 'Waterfront',
    featured: true,
    has3DTour: true,
    features: ['waterfront', 'balcony', 'sea', 'marina', 'gym', 'parking'],
    amenities: ['Marina Panorama Balcony', 'Residents Gym & Spa', 'Valet Parking', 'Concierge Desk', 'Private Berth Access'],
    description:
      'An airy waterfront apartment concept with sweeping marina views, open-plan living and direct access to waterfront promenades and private dining.',
    agentId: 'elena',
    coords: { x: 62, y: 50 },
    floorPlans: [
      { label: 'Main Residence', area: '1,420 sq ft', summary: 'Corner living & dining room, wrap-around balcony, open kitchen, two en-suite bedrooms.' },
    ],
  },
  {
    id: 3,
    title: 'The Grand Atrium',
    city: 'Dubai',
    country: 'United Arab Emirates',
    neighborhood: 'Downtown Dubai',
    type: 'Penthouse',
    mode: 'Buy',
    priceAED: 6800000,
    beds: 3,
    baths: 4,
    areaSqFt: 3200,
    yearBuilt: 2025,
    image: IMG.penthouse,
    gallery: [IMG.penthouse, IMG.interior, IMG.tower, IMG.marina],
    tag: 'Penthouse',
    featured: true,
    has3DTour: true,
    features: ['skyline', 'balcony', 'city', 'burj', 'terrace', 'parking'],
    amenities: ['Private Sky Terrace', 'Direct Elevator Lobby', 'Wine Cellar', 'Acoustic Cinema Room', 'Sky Pool Access'],
    description:
      'An expansive penthouse concept with museum-grade finishes, a private wrap-around terrace and panoramic skyline views over the heart of Downtown Dubai.',
    agentId: 'elena',
    coords: { x: 64, y: 48 },
    floorPlans: [
      { label: 'Penthouse Level', area: '2,400 sq ft', summary: 'Panoramic great room, marble island kitchen, three bedroom suites & service quarters.' },
      { label: 'Sky Terrace', area: '800 sq ft', summary: 'Plunge pool, sunken firepit lounge, outdoor dining pergola.' },
    ],
  },
  {
    id: 4,
    title: 'Hillside Garden Home',
    city: 'Dubai',
    country: 'United Arab Emirates',
    neighborhood: 'Dubai Hills',
    type: 'Townhouse',
    mode: 'Buy',
    priceAED: 2750000,
    beds: 3,
    baths: 3,
    areaSqFt: 2180,
    yearBuilt: 2022,
    image: IMG.townhouse,
    gallery: [IMG.townhouse, IMG.interior, IMG.villa],
    tag: 'Family Living',
    featured: false,
    has3DTour: false,
    features: ['garden', 'family', 'parking', 'quiet'],
    amenities: ['Private Garden', 'Park Access', 'Championship Golf Nearby', 'Covered Parking', 'Community Clubhouse'],
    description:
      'A thoughtful townhouse concept with landscaped outdoor space, three sunlit bedrooms and a practical family-oriented layout moments from parkland.',
    agentId: 'tariq',
    coords: { x: 63, y: 51 },
    floorPlans: [
      { label: 'Ground Floor', area: '1,180 sq ft', summary: 'Open-plan living room, patio doors to garden, kitchen, utility & powder room.' },
      { label: 'Upper Floor', area: '1,000 sq ft', summary: 'Primary bedroom suite with walk-in dressing room plus two family bedrooms.' },
    ],
  },
  {
    id: 5,
    title: 'The Glasshouse',
    city: 'Dubai',
    country: 'United Arab Emirates',
    neighborhood: 'Business Bay',
    type: 'Apartment',
    mode: 'Rent',
    priceAED: 1350000,
    beds: 1,
    baths: 2,
    areaSqFt: 890,
    yearBuilt: 2024,
    image: IMG.tower,
    gallery: [IMG.tower, IMG.interior, IMG.marina],
    tag: 'City Living',
    featured: false,
    has3DTour: false,
    features: ['skyline', 'city', 'gym', 'balcony'],
    amenities: ['Floor-to-Ceiling Glass', 'Rooftop Pool', 'Executive Lounge', 'High-Speed Fiber', 'Concierge'],
    description:
      'A modern one-bedroom apartment concept designed around urban convenience, crisp architectural glazing and abundant natural light.',
    agentId: 'tariq',
    coords: { x: 63.5, y: 48.5 },
    floorPlans: [
      { label: 'Residence Plan', area: '890 sq ft', summary: 'Living salon with canal view, chef kitchen, bedroom suite & private balcony.' },
    ],
  },
  {
    id: 6,
    title: 'The Olive Court',
    city: 'Dubai',
    country: 'United Arab Emirates',
    neighborhood: 'Dubai Hills',
    type: 'Villa',
    mode: 'Buy',
    priceAED: 4200000,
    beds: 4,
    baths: 4,
    areaSqFt: 2900,
    yearBuilt: 2023,
    image: IMG.hero,
    gallery: [IMG.hero, IMG.villa, IMG.interior],
    tag: 'Garden Villa',
    featured: true,
    has3DTour: true,
    features: ['garden', 'pool', 'family', 'parking', 'private'],
    amenities: ['Courtyard Olive Grove', 'Heated Lap Pool', 'Solar Ready', 'Outdoor Kitchen', 'Smart Irrigation'],
    description:
      'A spacious villa concept anchored by a tranquil olive courtyard, private pool and an inviting open-plan living pavilion.',
    agentId: 'tariq',
    coords: { x: 62.5, y: 49.5 },
    floorPlans: [
      { label: 'Courtyard Level', area: '1,700 sq ft', summary: 'Wrap-around glazing overlooking olive courtyard, lap pool, dining & kitchen.' },
      { label: 'Suite Level', area: '1,200 sq ft', summary: 'Four serene bedrooms with bespoke oak millwork.' },
    ],
  },
  // --- International expansion listings (London, New York, Singapore, Mumbai) ---
  {
    id: 7,
    title: 'One Mayfair Terrace',
    city: 'London',
    country: 'United Kingdom',
    neighborhood: 'Mayfair',
    type: 'Townhouse',
    mode: 'Buy',
    priceAED: 28500000,
    beds: 5,
    baths: 6,
    areaSqFt: 4950,
    yearBuilt: 1898,
    image: IMG.interior,
    gallery: [IMG.interior, IMG.townhouse, IMG.penthouse],
    tag: 'Heritage',
    featured: true,
    has3DTour: true,
    features: ['garden', 'private', 'quiet', 'terrace', 'parking'],
    amenities: ['Private Garden Square', 'Wine Tasting Room', 'Wellness Spa', 'Internal Lift', 'Staff Quarters'],
    description:
      'A Grade II inspired residence seamlessly uniting Georgian proportions with contemporary stone interiors in the quiet heart of Mayfair.',
    agentId: 'claire',
    coords: { x: 48, y: 31 },
    floorPlans: [
      { label: 'Drawing Room Floor', area: '1,800 sq ft', summary: 'Triple-aspect reception room, library, formal dining overlooking gardens.' },
      { label: 'Primary & Suites', area: '3,150 sq ft', summary: 'Full-floor primary suite, four guest bedrooms, subterranean pool & gym.' },
    ],
  },
  {
    id: 8,
    title: 'Belgravia Sky Loft',
    city: 'London',
    country: 'United Kingdom',
    neighborhood: 'Belgravia',
    type: 'Penthouse',
    mode: 'Rent',
    priceAED: 920000,
    beds: 3,
    baths: 3,
    areaSqFt: 2450,
    yearBuilt: 2022,
    image: IMG.penthouse,
    gallery: [IMG.penthouse, IMG.interior, IMG.tower],
    tag: 'For Lease',
    featured: false,
    has3DTour: true,
    features: ['terrace', 'skyline', 'balcony', 'quiet', 'parking'],
    amenities: ['South-Facing Terrace', '24-Hour Porter', 'Underground Parking', 'Underfloor Heating'],
    description:
      'A refined lateral penthouse offering quiet sophistication above Eaton Square with custom bronze detailing and private elevator access.',
    agentId: 'claire',
    coords: { x: 47.5, y: 32 },
    floorPlans: [
      { label: 'Lateral Residence', area: '2,450 sq ft', summary: 'Expansive salon, Bulthaup kitchen, three bedroom suites & wrap terrace.' },
    ],
  },
  {
    id: 9,
    title: 'Central Park Crown',
    city: 'New York',
    country: 'United States',
    neighborhood: 'Midtown Manhattan',
    type: 'Penthouse',
    mode: 'Buy',
    priceAED: 44000000,
    beds: 4,
    baths: 5,
    areaSqFt: 4620,
    yearBuilt: 2024,
    image: IMG.tower,
    gallery: [IMG.tower, IMG.penthouse, IMG.interior],
    tag: 'Iconic View',
    featured: true,
    has3DTour: true,
    features: ['skyline', 'city', 'terrace', 'gym', 'balcony'],
    amenities: ['Direct Park Views', 'Private Sky Loggia', 'Olympic Indoor Pool', 'Private Dining Club', 'Helipad Coordination'],
    description:
      'Floating high above Billionaires’ Row, this full-floor penthouse frames unobstructed panoramas of Central Park through 14-foot acoustic glass.',
    agentId: 'marcus',
    coords: { x: 25, y: 37 },
    floorPlans: [
      { label: 'Full-Floor Plan', area: '4,620 sq ft', summary: '60-foot grand gallery overlooking the Park, chef kitchen, four corner suites.' },
    ],
  },
  {
    id: 10,
    title: 'Tribeca Cast-Iron Residence',
    city: 'New York',
    country: 'United States',
    neighborhood: 'Tribeca',
    type: 'Apartment',
    mode: 'Buy',
    priceAED: 19200000,
    beds: 3,
    baths: 4,
    areaSqFt: 3180,
    yearBuilt: 1912,
    image: IMG.marina,
    gallery: [IMG.marina, IMG.interior, IMG.townhouse],
    tag: 'Architectural',
    featured: false,
    has3DTour: false,
    features: ['city', 'private', 'balcony', 'parking'],
    amenities: ['Keyed Elevator', 'Original Columns', 'Radiant Heated Floors', 'Landscaped Roof Deck'],
    description:
      'A gallery-scale loft combining historic cast-iron architecture with bespoke white-oak joinery and soft gallery lighting.',
    agentId: 'marcus',
    coords: { x: 24.5, y: 38.5 },
    floorPlans: [
      { label: 'Loft Floor', area: '3,180 sq ft', summary: 'Open living/dining expanse, library nook, three quiet rear-facing suites.' },
    ],
  },
  {
    id: 11,
    title: 'Nassim Sanctuary Villa',
    city: 'Singapore',
    country: 'Singapore',
    neighborhood: 'Nassim Road',
    type: 'Estate',
    mode: 'Buy',
    priceAED: 52000000,
    beds: 6,
    baths: 7,
    areaSqFt: 8400,
    yearBuilt: 2024,
    image: IMG.villa,
    gallery: [IMG.villa, IMG.hero, IMG.interior],
    tag: 'Good Class Bungalow',
    featured: true,
    has3DTour: true,
    features: ['pool', 'garden', 'private', 'family', 'parking', 'quiet'],
    amenities: ['25m Saltwater Pool', 'Private Botanical Garden', 'Tea Pavilion', 'Wine Vault', '6-Car Basement Garage'],
    description:
      'A rare tropical sanctuary nestled along Nassim Road, sculpted from travertine, teak, and cantilevered concrete hovering above reflecting ponds.',
    agentId: 'mei',
    coords: { x: 78, y: 63 },
    floorPlans: [
      { label: 'Garden Pavilion', area: '4,800 sq ft', summary: 'Reflecting pools, double-volume living, entertaining deck & guest wing.' },
      { label: 'Canopy Suites', area: '3,600 sq ft', summary: 'Five treetop suites, wellness studio & private family lounge.' },
    ],
  },
  {
    id: 12,
    title: 'Sea Breeze Villa Worli',
    city: 'Mumbai',
    country: 'India',
    neighborhood: 'Worli Sea Face',
    type: 'Penthouse',
    mode: 'Buy',
    priceAED: 23500000,
    beds: 4,
    baths: 5,
    areaSqFt: 4100,
    yearBuilt: 2025,
    image: IMG.hero,
    gallery: [IMG.hero, IMG.penthouse, IMG.marina, IMG.interior],
    tag: 'Arabian Sea',
    featured: true,
    has3DTour: true,
    features: ['sea', 'waterfront', 'balcony', 'terrace', 'gym', 'parking'],
    amenities: ['Unobstructed Sea Views', 'Private Plunge Pool', 'Sky Deck Lounge', 'Valet & Concierge', 'Wellness Club'],
    description:
      'Positioned directly above the Arabian Sea in Worli, this duplex sky residence blends warm Indian teak craftsmanship with sweeping horizon views.',
    agentId: 'arjun',
    coords: { x: 70, y: 53 },
    floorPlans: [
      { label: 'Lower Duplex', area: '2,300 sq ft', summary: 'Sea-facing salon, dining verandah, show kitchen & two suites.' },
      { label: 'Upper Duplex', area: '1,800 sq ft', summary: 'Primary sanctuary, private deck with plunge pool & sunset lounge.' },
    ],
  },
];

export const CITIES = [
  {
    name: 'Dubai' as CityName,
    country: 'United Arab Emirates',
    listings: 6,
    avgPrice: 'AED 3.8M',
    image: '/assets/marina.jpg',
    tagline: 'Waterfront icons & private desert villas',
  },
  {
    name: 'London' as CityName,
    country: 'United Kingdom',
    listings: 2,
    avgPrice: '£4.2M',
    image: '/assets/interior.jpg',
    tagline: 'Georgian townhouses & Belgravia penthouses',
  },
  {
    name: 'New York' as CityName,
    country: 'United States',
    listings: 2,
    avgPrice: '$8.6M',
    image: '/assets/tower.jpg',
    tagline: 'Skyline crowns & Tribeca lofts',
  },
  {
    name: 'Singapore' as CityName,
    country: 'Singapore',
    listings: 1,
    avgPrice: 'S$19.2M',
    image: '/assets/villa.jpg',
    tagline: 'Tropical sanctuaries & botanical estates',
  },
  {
    name: 'Mumbai' as CityName,
    country: 'India',
    listings: 1,
    avgPrice: '₹53 Cr',
    image: '/assets/penthouse.jpg',
    tagline: 'Arabian Sea duplexes & coastal towers',
  },
];
