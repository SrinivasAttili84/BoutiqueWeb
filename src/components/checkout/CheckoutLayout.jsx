import Breadcrumb from '../common/Breadcrumb'
import CheckoutSteps from './CheckoutSteps'
import OrderSummary from '../cart/OrderSummary'

/* Shared frame for the three checkout steps: steps, content, order summary. */
export default function CheckoutLayout({ step, lines, children, summaryFooter }) {
  return (
    <div className="checkout-page">
      <div className="checkout-page__inner">
        <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'Cart', href: '#/cart' }, { label: 'Checkout' }]} />
        <CheckoutSteps current={step} />
        <div className="cart-layout">
          <section className="checkout-main">{children}</section>
          <OrderSummary lines={lines}>{summaryFooter}</OrderSummary>
        </div>
      </div>
    </div>
  )
}
