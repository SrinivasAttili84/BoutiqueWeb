import Breadcrumb from '../components/common/Breadcrumb'
import OrderSummary from '../components/cart/OrderSummary'
import { useStore } from '../store/useStore'
import { formatINR } from '../utils/price'
import './cart-checkout.css'

function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" />
    </svg>
  )
}

export default function CartPage() {
  const { cart, setQuantity, removeFromCart } = useStore()
  const itemCount = cart.reduce((s, l) => s + l.quantity, 0)

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'Cart' }]} />
        <h1 className="cart-page__title">My Cart</h1>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <a className="btn btn--primary" href="#/ethnic-wear/sarees">
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-lines" aria-label="Items in your cart">
              <p className="cart-lines__count">{itemCount} {itemCount === 1 ? 'Item' : 'Items'}</p>
              <ul>
                {cart.map((line) => (
                  <li key={line.id} className="cart-line">
                    <div className="cart-line__media">
                      {line.image ? <img src={line.image} alt={line.name} /> : <span>Photo to be added</span>}
                    </div>
                    <div className="cart-line__info">
                      <h2>{line.name}</h2>
                      <p className="cart-line__variant">
                        {[line.colour, line.size].filter(Boolean).join(' | ') || 'Standard'}
                      </p>
                      <p className="cart-line__price">{formatINR(line.price)}</p>
                    </div>
                    <div className="cart-line__qty">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${line.name}`}
                        disabled={line.quantity <= 1}
                        onClick={() => setQuantity(line.id, line.quantity - 1)}
                      >
                        −
                      </button>
                      <output aria-live="polite">{line.quantity}</output>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${line.name}`}
                        onClick={() => setQuantity(line.id, line.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <p className="cart-line__total">{formatINR(line.price * line.quantity)}</p>
                    <button
                      type="button"
                      className="cart-line__remove"
                      aria-label={`Remove ${line.name}`}
                      onClick={() => removeFromCart(line.id)}
                    >
                      <TrashIcon />
                    </button>
                  </li>
                ))}
              </ul>
            </section>

            <OrderSummary lines={cart}>
              <a className="btn btn--primary btn--block order-summary__cta" href="#/checkout/address">
                Proceed to Checkout
              </a>
              <a className="order-summary__continue" href="#/ethnic-wear/sarees">
                Continue Shopping
              </a>
            </OrderSummary>
          </div>
        )}
      </div>
    </div>
  )
}
