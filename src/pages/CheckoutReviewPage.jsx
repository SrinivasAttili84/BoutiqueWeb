import { useDispatch, useSelector } from 'react-redux'
import CheckoutLayout from '../components/checkout/CheckoutLayout'
import { PAYMENT_METHODS } from '../checkout/schema'
import { clearCart } from '../store/cartSlice'
import { placeOrder, resetCheckout } from '../store/checkoutSlice'
import { useStore } from '../store/useStore'
import { cartTotals } from '../utils/cart'
import { formatINR } from '../utils/price'
import './cart-checkout.css'

/* Step 3: review everything and place the order. Placing is a mock: no payment is taken. */
export default function CheckoutReviewPage() {
  const { cart } = useStore()
  const dispatch = useDispatch()
  const addresses = useSelector((s) => s.addresses.items)
  const selectedId = useSelector((s) => s.addresses.selectedId)
  const method = useSelector((s) => s.checkout.paymentMethod)
  const placedOrder = useSelector((s) => s.checkout.placedOrder)
  const address = addresses.find((a) => a.id === selectedId)
  const methodLabel = PAYMENT_METHODS.find((m) => m.id === method)?.label

  if (placedOrder) {
    return (
      <div className="checkout-empty">
        <h1>Order placed</h1>
        <p>
          Thank you. Your order <strong>{placedOrder.id}</strong> for {formatINR(placedOrder.total)} is confirmed.
        </p>
        <p className="checkout-address__notice">This is a demo: no payment was taken and no order was sent to a warehouse.</p>
        <a className="btn btn--primary" href="#/" onClick={() => dispatch(resetCheckout())}>
          Back to Home
        </a>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h1>Your cart is empty</h1>
        <a className="btn btn--primary" href="#/ethnic-wear/sarees">Continue Shopping</a>
      </div>
    )
  }

  if (!address) {
    return (
      <div className="checkout-empty">
        <h1>Add a delivery address first</h1>
        <a className="btn btn--primary" href="#/checkout/address">Go to Address</a>
      </div>
    )
  }

  if (!method) {
    return (
      <div className="checkout-empty">
        <h1>Choose a payment method first</h1>
        <a className="btn btn--primary" href="#/checkout/payment">Go to Payment</a>
      </div>
    )
  }

  const placeNow = () => {
    const { total } = cartTotals(cart)
    const id = `LH${Date.now().toString().slice(-8)}`
    dispatch(placeOrder({ id, total }))
    dispatch(clearCart())
  }

  return (
    <CheckoutLayout
      step={2}
      lines={cart}
      summaryFooter={
        <>
          <button type="button" className="btn btn--primary btn--block order-summary__cta" onClick={placeNow}>
            Place Order
          </button>
          <a className="order-summary__continue" href="#/checkout/payment">
            ← Back to payment
          </a>
        </>
      }
    >
      <div className="checkout-address">
        <div className="checkout-address__head">
          <h1>Review &amp; Place Order</h1>
        </div>

        <section className="review-block" aria-labelledby="review-address">
          <div className="review-block__head">
            <h2 id="review-address">Deliver to</h2>
            <a href="#/checkout/address">Change</a>
          </div>
          <p>
            <strong>{address.name}</strong>
            <br />
            {[address.line1, address.landmark].filter(Boolean).join(', ')}
            <br />
            {address.city}, {address.state} - {address.pincode}
            <br />
            Mobile: {address.phone}
          </p>
        </section>

        <section className="review-block" aria-labelledby="review-payment">
          <div className="review-block__head">
            <h2 id="review-payment">Payment</h2>
            <a href="#/checkout/payment">Change</a>
          </div>
          <p>{methodLabel}</p>
        </section>

        <section className="review-block" aria-labelledby="review-items">
          <div className="review-block__head">
            <h2 id="review-items">Items ({cart.reduce((s, l) => s + l.quantity, 0)})</h2>
            <a href="#/cart">Edit cart</a>
          </div>
          <ul className="review-items">
            {cart.map((line) => (
              <li key={line.id}>
                <span>
                  {line.name}
                  <span className="review-items__variant">
                    {' '}· {[line.colour, line.size].filter(Boolean).join(' | ') || 'Standard'} · Qty {line.quantity}
                  </span>
                </span>
                <span>{formatINR(line.price * line.quantity)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </CheckoutLayout>
  )
}
