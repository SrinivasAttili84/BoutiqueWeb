const STEPS = [
  { label: 'Address', href: '#/checkout/address' },
  { label: 'Payment', href: '#/checkout/payment' },
  { label: 'Review & Place Order', href: '#/checkout/review' },
]

/* Three-step checkout indicator. Completed steps link back. `current` is zero-based. */
export default function CheckoutSteps({ current = 0 }) {
  return (
    <ol className="checkout-steps" aria-label="Checkout progress">
      {STEPS.map((s, i) => {
        const done = i < current
        const body = (
          <>
            <span className="checkout-steps__dot">{done ? '✓' : i + 1}</span>
            <span className="checkout-steps__label">{s.label}</span>
          </>
        )
        return (
          <li
            key={s.label}
            className={`checkout-steps__step${i === current ? ' is-current' : ''}${done ? ' is-done' : ''}`}
            aria-current={i === current ? 'step' : undefined}
          >
            {done ? <a href={s.href}>{body}</a> : body}
          </li>
        )
      })}
    </ol>
  )
}
