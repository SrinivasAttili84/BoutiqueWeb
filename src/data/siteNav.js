/* Site-wide navigation and footer content. Paths are hash routes (e.g. #/women). */

export const CATEGORY_NAV = [
  {
    label: 'Women',
    href: '#/women',
    children: [
      { label: 'Sarees', href: '#/ethnic-wear/sarees' },
      { label: 'Kurtis & Suits', href: '#/category/kurtis-suits' },
      { label: 'Dresses', href: '#/category/dresses' },
      { label: 'Western Wear', href: '#/category/western-wear' },
    ],
  },
  {
    label: 'Ethnic Wear',
    href: '#/ethnic-wear',
    children: [
      { label: 'Sarees', href: '#/ethnic-wear/sarees' },
      { label: 'Kurtis & Suits', href: '#/category/kurtis-suits' },
      { label: 'Stoles & Scarves', href: '#/category/stoles-scarves' },
    ],
  },
  {
    label: 'Western Wear',
    href: '#/western-wear',
    children: [
      { label: 'Dresses', href: '#/category/dresses' },
      { label: 'Tops', href: '#/category/tops' },
      { label: 'Jumpsuits', href: '#/category/jumpsuits' },
    ],
  },
  {
    label: 'Accessories',
    href: '#/accessories',
    children: [
      { label: 'Jewellery', href: '#/category/jewellery' },
      { label: 'Stoles & Scarves', href: '#/category/stoles-scarves' },
      { label: 'Bags', href: '#/category/bags' },
    ],
  },
  { label: 'New Arrivals', href: '#/new-arrivals' },
  { label: 'Our Story', href: '#/our-story' },
]

export const FOOTER_LINKS = {
  shop: {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', href: '#/new-arrivals' },
      { label: 'Best Sellers', href: '#/best-sellers' },
      { label: 'Offers', href: '#/offers' },
    ],
  },
  help: {
    title: 'Help',
    links: [
      { label: 'FAQs', href: '#/faqs' },
      { label: 'Shipping Policy', href: '#/shipping' },
      { label: 'Return Policy', href: '#/returns' },
      { label: 'Track Order', href: '#/track-order' },
    ],
  },
}

export const LEGAL_LINKS = [
  { label: 'Terms & Conditions', href: '#/terms' },
  { label: 'Privacy Policy', href: '#/privacy' },
  { label: 'Contact Us', href: '#/contact' },
]

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/' },
  { label: 'YouTube', href: 'https://www.youtube.com/' },
]
