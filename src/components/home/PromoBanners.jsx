import promoEthnic from '../../assets/home/promo-ethnic.jpg'
import promoWestern from '../../assets/home/promo-western.jpg'

const PROMOS = [
  { image: promoEthnic, title: 'Ethnic Elegance Redefined', text: 'Traditional styles with a modern twist.', cta: 'Shop Ethnic', href: '#/ethnic-wear' },
  { image: promoWestern, title: 'Western Vibes Only for You', text: 'Trendy wears for every mood.', cta: 'Shop Western', href: '#/western-wear' },
]

/* Two side-by-side promotional banners. */
export default function PromoBanners() {
  return (
    <section className="promo-banners" aria-label="Featured edits">
      {PROMOS.map((p) => (
        <a key={p.title} href={p.href} className="promo-banner">
          <div className="promo-banner__text">
            <h2>{p.title}</h2>
            <p>{p.text}</p>
            <span className="promo-banner__cta">
              {p.cta} <span aria-hidden="true">→</span>
            </span>
          </div>
          <div className="promo-banner__media" aria-hidden="true">
            {p.image ? <img src={p.image} alt="" /> : <span className="promo-banner__pending">Photo</span>}
          </div>
        </a>
      ))}
    </section>
  )
}
