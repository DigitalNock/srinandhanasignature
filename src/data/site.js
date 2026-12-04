// All content on this site is taken from the Sri Nandana Signature e-brochure (12-11-26).
const B = import.meta.env.BASE_URL
export const img = (p) => `${B}images/${p}`

export const project = {
  name: 'Sri Nandana Signature',
  by: 'Sri Nandana Infra',
  byTagline: 'Crafting quality homes',
  kicker: 'Premium Apartment Project',
  headline: 'An Exquisite Choice for an Extraordinary Lifestyle',
  tagline: 'Think big, get the space you truly deserve',
  summary: '2 & 3 BHK luxury residential apartments @ Ananthanagar Road, Hilalige Main Road, nearby Gold Coins Club, Andapura, off Electronic City Phase-2',
  address: 'SY No 35/2, Hilalige Rd, Nearby Gold Coins Club, Glass Factory Layout, Electronic City Phase-2, Andapura, Karnataka 560100',
  mapQuery: 'Gold Coins Club, Hilalige Road, Electronic City Phase 2, Bengaluru 560100',
  phone: '+91 9066 664 444',
  phoneHref: 'tel:+919066664444',
  whatsapp: '919066664444',
  email: 'info@spacez.in',
  rera: 'PRM/KA/RERA/1251/308/PR/301026/009060',
  brochure: `${B}Sri-Nandana-Signature-E-Brochure.pdf`,
  // Mail endpoints, tried in order:
  //   /api/send-mail  -> Vercel serverless function (api/send-mail.js)
  //   /send-mail.php  -> PHP version for Hostinger / Apache hosting (public/send-mail.php)
  endpoints: [`${B}api/send-mail`, `${B}send-mail.php`],
  disclaimer:
    'The contents of this website and brochure are purely conceptual and not legally binding on the developer. The developer reserves the right to amend the plans and specifications without prior notice. Images are artistic impressions.',
}

export const approvals = [
  { title: 'RERA', sub: 'Approved', icon: img('icons/rera.png') },
  { title: 'BMRDA', sub: 'Approved', icon: img('icons/bmrda.png') },
  { title: 'E-Khata', sub: 'Flats', icon: img('icons/ekhata.png') },
  { title: 'No', sub: 'Common walls', icon: img('icons/no-common-walls.png') },
  { title: 'CC & OC', sub: 'Project', icon: img('icons/cc-oc.png') },
]

// Key numbers (brochure page 2 + area statement)
export const stats = [
  { value: '2', unit: 'BHK', label: '1130 – 1200 sq.ft' },
  { value: '3', unit: 'BHK', label: '1345 – 1480 sq.ft' },
  { value: 'G+3', label: 'Ground + 3 floors' },
  { value: '96', label: 'Total flats' },
  { value: '100%', label: 'Vastu' },
  { value: '56%', label: 'Open space' },
]

export const welcome = {
  title: 'An Ideal Blend of Comfort and Luxury',
  text: [
    'We provide residents with an unparalleled living experience.',
    'Join us as we invite you to discover the epitome of refined living and elevate your lifestyle to new heights. Embrace the luxury that awaits you at Sri Nandana Signature!',
  ],
  features: [
    'Vastu compliant homes',
    'Futuristic design homes',
    'No common walls',
    'North, East & West facing entrances',
    '56% open space',
    '48% UDS',
  ],
}

// Amenity cards (brochure pages 8, 10 & 12)
export const amenities = [
  { title: 'Swimming Pool', note: 'Elders pool with a separate kids pool and pool deck', img: img('amenities/pool.webp'), pos: '60% 50%' },
  { title: 'Kids Pool', note: 'A shallow pool for little swimmers', img: img('amenities/pool-kid.webp') },
  { title: 'Shuttle Court', note: 'A dedicated court for sports enthusiasts', img: img('amenities/shuttle.webp') },
  { title: 'Dribble Court', note: 'Basketball court for evening games', img: img('amenities/basketball.webp'), pos: '45% 50%' },
  { title: 'Multipurpose Sports Space', note: 'Relaxation, reimagined for every age', img: img('amenities/tennis.webp') },
  { title: 'Children’s Play on Sand', note: 'Play equipment, hop scotch and trampoline', img: img('amenities/kids-play.webp') },
  { title: 'Jogging Track', note: '6 ft wide track around the campus', img: img('amenities/jogging.webp') },
  { title: 'Elders Zone', note: 'With exercise equipment and pergola seating', img: img('amenities/pergola.webp') },
  { title: 'Cycling Paths', note: 'Moments that move with you', img: img('amenities/cycling.webp') },
  { title: 'Community Garden', note: 'More than homes, a happy community', img: img('amenities/community.webp') },
]

// Master plan legend (brochure page 12)
export const legend = [
  'Entry / Exit arch', 'Elders zone with exercise equipment', 'Dribble court', 'Shuttle court', 'STP',
  'Elders pool', 'Kids pool', 'Hop scotch', 'Children’s play on sand with play equipment', 'Trampoline',
  'Multi-purpose hall', 'Indoor games', 'Gym', 'Jogging track', '4 No. lifts', 'Underground sump', 'Collection tank',
]

// Area statements (brochure page 3)
const rows = (block, list) =>
  list.map(([no, area, type, facing]) => ({ block, no, area, type: `${type} BHK`, facing }))

export const units = [
  ...rows('A', [
    ['001', 1375, 3, 'North'], ['002', 1455, 3, 'North'], ['003', 1440, 3, 'North'], ['004', 1385, 3, 'North'],
    ['005', 1425, 3, 'East'], ['006', 1375, 3, 'East'], ['007', 1200, 2, 'East'], ['008', 1150, 2, 'North'],
    ['009', 1455, 3, 'North'], ['010', 1130, 2, 'East'], ['011', 1355, 3, 'East'], ['012', 1150, 2, 'North'],
  ]),
  ...rows('B', [
    ['013', 1345, 3, 'West'], ['014', 1450, 3, 'North'], ['015', 1375, 3, 'North'], ['016', 1385, 3, 'North'],
    ['017', 1450, 3, 'East'], ['018', 1480, 3, 'East'], ['019', 1185, 2, 'East'], ['020', 1135, 2, 'North'],
    ['021', 1375, 3, 'North'], ['022', 1130, 2, 'East'], ['023', 1435, 3, 'East'], ['024', 1165, 2, 'North'],
  ]),
]

export const plans = [
  { id: 'typical', label: 'Typical Floor', title: 'Typical floor plan', note: 'Block A and Block B with the landscaped side garden. North by road.', src: img('plans/typical-floor.webp'), ratio: 3000 / 2245 },
  { id: 'block-a', label: 'Block A', title: 'Block A · Individual block floor plan', note: 'Units 1 to 12 with room dimensions.', src: img('plans/block-a.webp'), ratio: 3200 / 1805 },
  { id: 'block-b', label: 'Block B', title: 'Block B · Individual block floor plan', note: 'Units 13 to 24 with room dimensions.', src: img('plans/block-b.webp'), ratio: 3200 / 1829 },
]

export const isometric = [
  {
    unit: 'Unit-18', area: 1480, type: '3 BHK', facing: 'East', src: img('plans/unit-18-iso.webp'),
    rooms: [
      ['Living / Dining', `12'0" × 22'3"`], ['Kitchen', `12'0" × 8'0"`], ['Utility', `10'0" × 4'0"`],
      ['Master bedroom', `11'6" × 12'0"`], ['Bedroom 1', `11'6" × 11'6"`], ['Bedroom 2', `11'6" × 10'3"`],
      ['Attached toilet (shower)', `4'6" × 8'9"`], ['Common toilet', `4'6" × 8'0"`],
      ['Balcony', `12'9" × 5'0"`], ['Balcony', `4'0" × 12'9"`],
    ],
  },
  {
    unit: 'Unit-7', area: 1200, type: '2 BHK', facing: 'East', src: img('plans/unit-7-iso.webp'),
    rooms: [
      ['Living', `11'6" × 12'6"`], ['Dining', `11'6" × 8'3"`], ['Kitchen', `11'6" × 8'0"`], ['Utility', `11'6" × 4'0"`],
      ['Master bedroom', `11'9" × 12'0"`], ['Bedroom', `11'9" × 11'6"`],
      ['Attached toilet (shower)', `8'6" × 4'6"`], ['Common toilet (shower)', `9'0" × 4'6"`],
      ['Balcony', `12'9" × 5'0"`], ['Balcony', `12'3" × 5'0"`],
    ],
  },
]

// Specifications (brochure page 9)
export const specs = [
  { id: 'structure', title: 'Structure', points: ['RCC frame with columns'] },
  { id: 'masonry', title: 'Masonry', points: ['Solid blocks for walls', 'External 6" and internal 4"'] },
  { id: 'doors', title: 'Doors', points: ['Main door of teak wood frame with teak panelled door', 'All other doors are Red Sal wood frame with flush doors'] },
  { id: 'windows', title: 'Windows', points: ['UPVC windows with 3 track & 2 track'] },
  { id: 'flooring', title: 'Flooring', points: ['Vitrified tiles in entire flat'] },
  { id: 'kitchen', title: 'Kitchen', points: ['Steel sink on granite platform with 2 feet height dado above platform', 'Power point provision for drinking water purifier, refrigerator, cooking range and exhaust fan'] },
  { id: 'toilets', title: 'Toilets', points: ['Jacquar / equivalent hot & cold mixer in master bedroom', 'Glazed ceramic tiles', 'Wall tiles up to 7 feet height', 'Jacquar / equivalent sanitary fittings', 'EWC & wash basin in all toilets'] },
  { id: 'painting', title: 'Painting', points: ['Asian Paints interior emulsion paint', 'External Apex, enamel paint for grills / doors'] },
  { id: 'electrical', title: 'Electrical', points: ['Provision for 1 AC point in master bedroom', 'TV & telecom point in living & master bedroom', 'Anchor modular switches or equivalent'] },
  { id: 'common', title: 'Common Area', points: ['Granite flooring for lobby & staircase', 'MS railings on all floors', 'Balcony SS grills with glass'] },
  { id: 'water', title: 'Water Supply', points: ['24 hours water supply from borewell with overhead tank & sump'] },
  { id: 'parking', title: 'Car Parking', points: ['Spacious covered car parking'] },
  { id: 'lift', title: 'Lift', points: ['Standard make 4 lifts'] },
]

// Connectivity (brochure page 6) – distance from key areas, less than 5 km
export const connectivity = [
  {
    id: 'landmarks', label: 'Landmarks & IT',
    items: [
      ['Hebbagodi Metro Station', '1.2 km'], ['Biocon', '1.5 km'], ['D’Mart', '2 km'], ['Gold Coins Club', '3 km'],
      ['Elevated 4-lane Expressway Flyover', '3.5 km'], ['6-lane Bangalore–Hosur Main Road (NH-7)', '1.25 km'],
      ['Infosys, HP, TCS, Timken', '3.5 km'], ['Wipro Technologies', '3.5 km'],
      ['Electronic City NICE Road corridor', '4.5 km'],
    ],
  },
  {
    id: 'banks', label: 'Banks',
    items: [['ICICI', '2 km'], ['HDFC', '2 km'], ['Axis Bank', ''], ['Indian Bank', ''], ['Punjab National Bank', '']],
  },
  {
    id: 'hospitals', label: 'Hospitals',
    items: [
      ['Narayana Hrudayalaya', '2.5 km'], ['Bhoomika Multi Speciality Hospital', ''], ['Live 100 Hospital', ''],
      ['Swamy Trauma Care', ''], ['Sparsh Hospital', ''], ['Vimalaya Hospital', ''], ['Srinidhi Hospital', ''],
    ],
  },
  {
    id: 'education', label: 'Education',
    items: [
      ['SFS School & College', '1.5 km'], ['National Public School (NPS)', '1.5 km'], ['Symbiosis & PES University colleges', '2.5 km'],
      ['JSP School', ''], ['Delhi Public School', ''], ['Vidya Vahini Public School', ''], ['Day School', ''],
      ['Paradise Residential School', ''], ['Acts Secondary School', ''], ['BRS Global Center', ''],
      ['Suryodaya Pre University College', ''],
    ],
  },
  {
    id: 'metro', label: 'Metro',
    items: [
      ['Biocon Hebbagodi', ''], ['Bommasandra Metro Station', ''], ['Huskur Road Metro Station', ''],
      ['Hosa Road Metro Station', ''], ['Electronic City Metro Station', ''],
    ],
  },
]

export const nearbyTags = [
  'Prime location', 'Metro stations', 'Shopping malls', 'Ring road', 'Health centres',
  'Corporate companies', 'Schools & colleges', 'Fast food & restaurants', 'Banks', 'Entertainment zones',
]

export const gallery = [
  { src: img('hero-day.webp'), title: 'Elevation', cat: 'Exterior', span: 'md:col-span-2' },
  { src: img('amenities/tennis.webp'), title: 'Multipurpose sports space', cat: 'Amenities' },
  { src: img('elevation-night.webp'), title: 'Evening elevation', cat: 'Exterior', span: 'md:col-span-2' },
  { src: img('amenities/pool-kid.webp'), title: 'Swimming pool', cat: 'Amenities' },
  { src: img('aerial.webp'), title: 'Aerial view', cat: 'Exterior' },
  { src: img('amenities/live-contemporary.webp'), title: 'Live contemporary', cat: 'Lifestyle' },
  { src: img('family-walk.webp'), title: 'Green open spaces', cat: 'Lifestyle' },
  { src: img('amenities/shuttle.webp'), title: 'Shuttle court', cat: 'Amenities' },
  { src: img('amenities/dribble.webp'), title: 'Dribble court', cat: 'Amenities' },
  { src: img('amenities/community.webp'), title: 'A happy community', cat: 'Lifestyle' },
  { src: img('interior.webp'), title: 'Interiors', cat: 'Interiors', span: 'md:col-span-2' },
]
