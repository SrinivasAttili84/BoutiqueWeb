import { formatINR } from '../../utils/price'
import { cartTotals } from '../../utils/cart'

export default function OrderSummary({ lines, children }) {
  const t = cartTotals(lines)
  return (
    <aside className="order-summary" aria-label="Order summary">
      <h2 className="order-summary__title">Order Summary</h2>
      <dl className="order-summary__rows">
        <div>
          <dt>Items ({t.items})</dt>
          <dd>{formatINR(t.subtotal)}</dd>
        </div>
        <div>
          <dt>Discount</dt>
          <dd className="order-summary__discount">−{formatINR(t.discount)}</dd>
        </div>
        <div>
          <dt>Shipping</dt>
          <dd>{t.shipping === 0 ? <span className="order-summary__free">FREE</span> : formatINR(t.shipping)}</dd>
        </div>
        <div className="order-summary__total">
          <dt>Total</dt>
          <dd>{formatINR(t.total)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  )
}
