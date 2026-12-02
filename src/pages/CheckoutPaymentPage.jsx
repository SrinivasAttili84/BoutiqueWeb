import { goTo } from '../utils/navigate'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch, useSelector } from 'react-redux'
import CheckoutLayout from '../components/checkout/CheckoutLayout'
import { PAYMENT_METHODS, paymentSchema } from '../checkout/schema'
import { setPaymentMethod } from '../store/checkoutSlice'
import { useStore } from '../store/useStore'
import './cart-checkout.css'

/* Step 2: choose a payment method. Payments are not processed yet. */
export default function CheckoutPaymentPage() {
  const { cart } = useStore()
  const dispatch = useDispatch()
  const addresses = useSelector((s) => s.addresses.items)
  const selectedId = useSelector((s) => s.addresses.selectedId)
  const savedMethod = useSelector((s) => s.checkout.paymentMethod)
  const address = addresses.find((a) => a.id === selectedId)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: { method: savedMethod ?? undefined },
  })

  const onSubmit = ({ method }) => {
    dispatch(setPaymentMethod(method))
    goTo('#/checkout/review')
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

  return (
    <CheckoutLayout
      step={1}
      lines={cart}
      summaryFooter={
        <>
          <button type="submit" form="payment-form" className="btn btn--primary btn--block order-summary__cta">
            Continue to Review
          </button>
          <a className="order-summary__continue" href="#/checkout/address">
            ← Back to address
          </a>
        </>
      }
    >
      <div className="checkout-address">
        <div className="checkout-address__head">
          <h1>Payment Method</h1>
        </div>

        <p className="checkout-payment__deliver">
          Delivering to <strong>{address.name}</strong>, {address.city} - {address.pincode}
        </p>

        <form id="payment-form" className="payment-options" onSubmit={handleSubmit(onSubmit)} noValidate>
          <fieldset className="payment-options__list">
            <legend className="visually-hidden">Payment methods</legend>
            {PAYMENT_METHODS.map((m) => (
              <label key={m.id} className="payment-option">
                <input type="radio" value={m.id} {...register('method')} />
                <span>
                  <strong>{m.label}</strong>
                  <span className="payment-option__detail">{m.detail}</span>
                </span>
              </label>
            ))}
          </fieldset>
          {errors.method && (
            <p className="field__error" role="alert">
              {errors.method.message}
            </p>
          )}
        </form>

        <p className="checkout-address__notice">Payments are not processed in this version. Your choice is saved for the review step.</p>
      </div>
    </CheckoutLayout>
  )
}
