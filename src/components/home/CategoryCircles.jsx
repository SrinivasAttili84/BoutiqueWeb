import cat0 from '../../assets/categories/sarees.jpg'
import cat1 from '../../assets/categories/kurtis-suits.jpg'
import cat2 from '../../assets/categories/dresses.jpg'
import cat3 from '../../assets/categories/western-wear.jpg'
import cat4 from '../../assets/categories/accessories.jpg'
import cat5 from '../../assets/categories/jewellery.jpg'
import cat6 from '../../assets/categories/stoles-scarves.jpg'

const CATEGORIES = [
  { image: cat0, label: 'Sarees', href: '#/ethnic-wear/sarees' },
  { image: cat1, label: 'Kurtis & Suits', href: '#/category/kurtis-suits' },
  { image: cat2, label: 'Dresses', href: '#/category/dresses' },
  { image: cat3, label: 'Western Wear', href: '#/category/western-wear' },
  { image: cat4, label: 'Accessories', href: '#/accessories' },
  { image: cat5, label: 'Jewellery', href: '#/category/jewellery' },
  { image: cat6, label: 'Stoles & Scarves', href: '#/category/stoles-scarves' },
]

/* Round category shortcuts. Photos go in each circle once supplied. */
export default function CategoryCircles() {
  return (
    <nav className="category-circles" aria-label="Shop by category">
      <ul>
        {CATEGORIES.map((c) => (
          <li key={c.label}>
            <a href={c.href} className="category-circle">
              <span className="category-circle__media" aria-hidden="true">
                {c.image ? <img src={c.image} alt="" /> : <span className="category-circle__pending">Photo</span>}
              </span>
              <span className="category-circle__label">{c.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
