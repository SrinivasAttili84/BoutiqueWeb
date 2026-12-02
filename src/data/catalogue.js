/*
 * Full mock catalogue used by search, category pages and product details.
 * Sarees come from sarees.js; other categories are added here. Prices in INR.
 */
import { REVIEWS, SAREES } from './sarees'
import partyGown1 from '../assets/products/party-wear-gown-1.jpg'
import sequinsDress1 from '../assets/products/sequins-dress-1.jpg'

const OTHERS = [
  { id: 'party-wear-gown', images: [partyGown1], name: 'Party Wear Gown', category: 'Dresses', fabric: 'Sequin Net', colour: 'Navy', colourOptions: ['Navy', 'Gold', 'Plum'], sizes: ['S, M, L, XL'], price: 3999, mrp: 5999, rating: 4.3, reviews: 412, description: 'A floor-length party gown in sequin net with a fitted bodice and a flowing hemline. Made for evening celebrations.', highlights: ['Sequin net with lining', 'Fitted bodice with flared skirt', 'Dry clean recommended'] },
  { id: 'sequins-dress', images: [sequinsDress1], name: 'Sequins Dress', category: 'Dresses', fabric: 'Sequin', colour: 'Plum', colourOptions: ['Plum', 'Rose', 'Gold'], sizes: ['S, M, L, XL'], price: 2799, mrp: 4299, rating: 4.2, reviews: 188, description: 'A sparkling sequin dress with a V-neck and a midi length. Easy to dress up for parties.', highlights: ['All-over sequin embellishment', 'Concealed side zip', 'Dry clean only'] },
  { id: 'printed-midi-dress', name: 'Printed Midi Dress', category: 'Dresses', fabric: 'Cotton', colour: 'Gold', colourOptions: ['Gold', 'Green', 'Rose'], sizes: ['S, M, L, XL'], price: 1899, mrp: 2999, rating: 4.1, reviews: 120, description: 'A breezy cotton midi dress with a floral print and tie waist. A relaxed everyday favourite.', highlights: ['Soft breathable cotton', 'Adjustable tie waist', 'Machine wash cold'] },
  { id: 'silk-kurta-set', name: 'Silk Kurta Set', category: 'Kurtis & Suits', fabric: 'Silk', colour: 'Green', colourOptions: ['Green', 'Gold', 'Plum'], sizes: ['S, M, L, XL'], price: 2199, mrp: 3299, rating: 4.4, reviews: 260, description: 'A silk kurta set with a matching dupatta and fine thread work at the neckline. Ideal for festive days.', highlights: ['Kurta, churidar and dupatta', 'Fine thread work neckline', 'Dry clean only'] },
  { id: 'chikankari-kurti', name: 'Chikankari Kurti', category: 'Kurtis & Suits', fabric: 'Cotton', colour: 'Rose', colourOptions: ['Rose', 'Navy', 'Gold'], sizes: ['S, M, L, XL'], price: 1299, mrp: 2199, rating: 4.3, reviews: 340, description: 'A hand-embroidered chikankari kurti in soft cotton. A light and graceful everyday choice.', highlights: ['Hand chikankari embroidery', 'Breathable cotton', 'Machine wash cold'] },
  { id: 'off-shoulder-top', name: 'Off-Shoulder Top', category: 'Western Wear', fabric: 'Georgette', colour: 'Navy', colourOptions: ['Navy', 'Rose', 'Ivory'], sizes: ['S, M, L, XL'], price: 999, mrp: 1699, rating: 4.0, reviews: 96, description: 'A flowy off-shoulder top with elasticated sleeves. Pairs well with jeans or a skirt.', highlights: ['Elasticated off-shoulder neckline', 'Lightweight georgette', 'Machine wash cold'] },
  { id: 'denim-shrug', name: 'Denim Shrug Jacket', category: 'Western Wear', fabric: 'Denim', colour: 'Deep Plum', colourOptions: ['Deep Plum', 'Navy', 'Plum'], sizes: ['S, M, L, XL'], price: 1799, mrp: 2499, rating: 4.2, reviews: 61, description: 'A cropped denim shrug with a relaxed fit. Layer it over dresses and tops.', highlights: ['Cropped relaxed fit', 'Soft washed denim', 'Machine wash cold'] },
  { id: 'western-jumpsuit', name: 'Western Jumpsuit', category: 'Western Wear', fabric: 'Crepe', colour: 'Green', colourOptions: ['Green', 'Plum', 'Navy'], sizes: ['S, M, L, XL'], price: 2499, mrp: 3599, rating: 4.5, reviews: 207, description: 'A tailored crepe jumpsuit with wide legs and a belted waist. Smart enough for work and evenings out.', highlights: ['Tailored crepe fabric', 'Wide-leg silhouette', 'Dry clean recommended'] },
]

const withDefaults = (p) => ({ images: [], reviewList: REVIEWS, ...p })

export const CATALOGUE = [...SAREES, ...OTHERS.map(withDefaults)]

export const CATALOGUE_CATEGORIES = [
  'Silk Sarees',
  'Cotton Sarees',
  'Georgette Sarees',
  'Party Wear Sarees',
  'Kurtis & Suits',
  'Dresses',
  'Western Wear',
]

/* Category page slugs (used by #/category/<slug>) to category names. */
export const CATEGORY_SLUGS = {
  'kurtis-suits': 'Kurtis & Suits',
  dresses: 'Dresses',
  'western-wear': 'Western Wear',
}

export const findProduct = (id) => CATALOGUE.find((p) => p.id === id)

/*
 * Simple search: each query word matches a product if it appears (singular or
 * plural) in its name, category, fabric, colour or description.
 */
export function searchProducts(query) {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => t.replace(/(es|s)$/, ''))
  if (terms.length === 0) return []
  return CATALOGUE.filter((p) => {
    const haystack = [p.name, p.category, p.fabric, p.colour, p.description].join(' ').toLowerCase()
    return terms.every((t) => haystack.includes(t))
  })
}
