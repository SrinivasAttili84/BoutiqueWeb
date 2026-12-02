import './service-benefits.css'

/* Four-up service strip. Reused on product, home and other pages. */
const BENEFITS = [
  { title: 'Free Shipping', text: 'On all orders across India' },
  { title: 'Easy Returns', text: '7-day hassle-free returns' },
  { title: 'Secure Payments', text: '100% encrypted checkout' },
  { title: 'Dedicated Support', text: 'Mon–Sat, 9am to 7pm IST' },
]

export default function ServiceBenefits() {
  return (
    <ul className="service-benefits" aria-label="Our promise">
      {BENEFITS.map((b) => (
        <li key={b.title} className="service-benefits__item">
          <span className="service-benefits__icon" aria-hidden="true">✦</span>
          <div>
            <p className="service-benefits__title">{b.title}</p>
            <p className="service-benefits__text">{b.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
