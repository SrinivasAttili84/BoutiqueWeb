import royalSilk1 from '../assets/products/saree-royal-silk-1.jpg'
import royalSilk2 from '../assets/products/saree-royal-silk-2.jpg'
import floralPrinted1 from '../assets/products/saree-floral-printed-1.jpg'
import designer1 from '../assets/products/saree-designer-1.jpg'
import partyWear1 from '../assets/products/saree-party-wear-1.jpg'
import georgette1 from '../assets/products/saree-georgette-1.jpg'
import chiffon1 from '../assets/products/saree-chiffon-1.jpg'
import kanjivaram1 from '../assets/products/saree-kanjivaram-1.jpg'
import net1 from '../assets/products/saree-net-1.jpg'

/*
 * Mock saree catalogue for the Sarees listing, search and product details pages.
 * Prices are in INR. Values follow the LuxeHer reference collage; prices and
 * ratings were read from a low-resolution image and should be confirmed.
 * `images` is empty until real photography is added; the UI shows image slots.
 */

export const SAREE_COLOURS = [
  { name: 'Rose', hex: '#D94D86' },
  { name: 'Plum', hex: '#861747' },
  { name: 'Gold', hex: '#D9A044' },
  { name: 'Green', hex: '#328B50' },
  { name: 'Navy', hex: '#1F3A5F' },
  { name: 'Deep Plum', hex: '#57132F' },
]

export const SAREE_SIZES = ['Free Size', 'S, M, L, XL']

export const SAREE_CATEGORIES = [
  'Silk Sarees',
  'Cotton Sarees',
  'Georgette Sarees',
  'Party Wear Sarees',
]

export const PRICE_BANDS = [
  { label: '₹0 – ₹2,000', min: 0, max: 2000 },
  { label: '₹2,000 – ₹4,000', min: 2000, max: 4000 },
  { label: '₹4,000 – ₹6,000', min: 4000, max: 6000 },
  { label: '₹6,000+', min: 6000, max: Infinity },
]

export const REVIEWS = [
  { name: 'Priya S.', rating: 5, date: '12 Nov 2026', title: 'Absolutely stunning', text: 'The colour is rich and the zari work catches the light beautifully. Worn it to a family wedding and received many compliments.' },
  { name: 'Ananya R.', rating: 4, date: '28 Oct 2026', title: 'Lovely drape', text: 'Feels luxurious and drapes well. The blouse piece matched the saree exactly. Delivery was quick and the packaging was lovely.' },
  { name: 'Meera K.', rating: 4, date: '03 Oct 2026', title: 'Good value', text: 'Quality is better than the price suggests. Pleats hold well through the day.' },
]

export const SAREES = [
  {
    id: 'saree-royal-silk',
    name: 'Royal Silk Saree',
    category: 'Silk Sarees',
    fabric: 'Silk',
    colour: 'Plum',
    colourOptions: ['Plum', 'Gold', 'Green', 'Navy'],
    sizes: ['Free Size'],
    price: 3499,
    mrp: 4999,
    rating: 4.5,
    reviews: 1248,
    images: [royalSilk1, royalSilk2],
    description: 'Elegant royal silk saree with intricate zari work and a rich pallu. Perfect for weddings and special occasions.',
    highlights: ['Premium silk blend fabric', 'Zari work with elegant border', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
  {
    id: 'saree-floral-printed',
    name: 'Floral Printed Saree',
    category: 'Cotton Sarees',
    fabric: 'Cotton',
    colour: 'Green',
    colourOptions: ['Green', 'Rose', 'Navy'],
    sizes: ['Free Size'],
    price: 2499,
    mrp: 3499,
    rating: 4.4,
    reviews: 800,
    images: [floralPrinted1],
    description: 'A breezy cotton saree with a hand-block floral print across the body and a fine contrast border. A light everyday choice.',
    highlights: ['Breathable pure cotton', 'Hand-block floral print', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
  {
    id: 'saree-designer',
    name: 'Designer Saree',
    category: 'Party Wear Sarees',
    fabric: 'Organza',
    colour: 'Rose',
    colourOptions: ['Rose', 'Gold', 'Plum'],
    sizes: ['Free Size'],
    price: 4099,
    mrp: 6999,
    rating: 4.6,
    reviews: 1100,
    images: [designer1],
    description: 'A sheer organza saree with a sequin-embroidered border and a sculpted pallu. Designed for evening events.',
    highlights: ['Sheer organza with sequin border', 'Sculpted pallu', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
  {
    id: 'saree-party-wear',
    name: 'Party Wear Saree',
    category: 'Party Wear Sarees',
    fabric: 'Georgette',
    colour: 'Rose',
    colourOptions: ['Rose', 'Plum', 'Gold'],
    sizes: ['Free Size'],
    price: 2899,
    mrp: 4199,
    rating: 4.4,
    reviews: 730,
    images: [partyWear1],
    description: 'A flowing georgette saree with a sheen finish and a fine stone-work border. Easy to drape for evening parties.',
    highlights: ['Georgette with sheen finish', 'Stone-work border', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
  {
    id: 'saree-georgette',
    name: 'Georgette Saree',
    category: 'Georgette Sarees',
    fabric: 'Georgette',
    colour: 'Green',
    colourOptions: ['Green', 'Gold', 'Navy'],
    sizes: ['Free Size'],
    price: 1999,
    mrp: 2999,
    rating: 4.3,
    reviews: 720,
    images: [georgette1],
    description: 'A soft georgette saree in deep green with a fine woven border. Lightweight and fluid for day functions.',
    highlights: ['Soft georgette fabric', 'Fine woven border', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
  {
    id: 'saree-chiffon',
    name: 'Chiffon Saree',
    category: 'Georgette Sarees',
    fabric: 'Chiffon',
    colour: 'Rose',
    colourOptions: ['Rose', 'Plum', 'Gold'],
    sizes: ['Free Size'],
    price: 1999,
    mrp: 2999,
    rating: 4.5,
    reviews: 380,
    images: [chiffon1],
    description: 'A featherlight chiffon saree with a delicate hand-finished edge. Its airy drape suits summer occasions.',
    highlights: ['Featherlight chiffon', 'Hand-finished edge', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
  {
    id: 'saree-kanjivaram',
    name: 'Kanjivaram Silk Saree',
    category: 'Silk Sarees',
    fabric: 'Silk',
    colour: 'Gold',
    colourOptions: ['Gold', 'Plum', 'Navy'],
    sizes: ['Free Size'],
    price: 5499,
    mrp: 7999,
    rating: 4.8,
    reviews: 720,
    images: [kanjivaram1],
    description: 'A handwoven Kanjivaram silk saree in traditional gold with a broad temple border. A timeless piece for bridal and festive wear.',
    highlights: ['Handwoven pure silk', 'Broad temple border', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
  {
    id: 'saree-net',
    name: 'Net Saree',
    category: 'Party Wear Sarees',
    fabric: 'Net',
    colour: 'Plum',
    colourOptions: ['Plum', 'Rose', 'Green'],
    sizes: ['Free Size'],
    price: 4499,
    mrp: 6499,
    rating: 4.0,
    reviews: 570,
    images: [net1],
    description: 'A sheer net saree with fine embroidered motifs across the body. Light, modern and easy to style.',
    highlights: ['Sheer net with embroidered motifs', 'Light and modern', 'Comes with unstitched blouse piece'],
    reviewList: REVIEWS,
  },
]

