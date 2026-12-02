import { goTo } from '../utils/navigate'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import AddressCard from '../components/checkout/AddressCard'
import AddressForm from '../components/checkout/AddressForm'
import CheckoutLayout from '../components/checkout/CheckoutLayout'
import { useStore } from '../store/useStore'
import { addAddress, removeAddress, selectAddress, setDefaultAddress, updateAddress } from '../store/addressSlice'
import './cart-checkout.css'

const FIELDS = ['name', 'phone', 'pincode', 'line1', 'landmark', 'city', 'state']

/* Step 1: choose or add a delivery address. */
export default function CheckoutAddressPage() {
  const { cart } = useStore()
  const dispatch = useDispatch()
  const addresses = useSelector((s) => s.addresses.items)
  const selectedId = useSelector((s) => s.addresses.selectedId)
  const [mode, setMode] = useState(null) // null | { type: 'new' | 'edit' | 'different', id? }
  const [notice, setNotice] = useState('')

  const editing = mode?.type === 'edit' ? addresses.find((a) => a.id === mode.id) : undefined

  const saveAddress = (values, { makeDefault }) => {
    if (mode.type === 'edit') {
      dispatch(updateAddress({ id: mode.id, values }))
      if (makeDefault) dispatch(setDefaultAddress(mode.id))
      dispatch(selectAddress(mode.id))
    } else {
      const id = `addr-${Date.now()}`
      dispatch(addAddress({ id, values, makeDefault: mode.type === 'new' && makeDefault }))
    }
    setMode(null)
    setNotice('Address saved.')
  }

  const continueToPayment = () => {
    if (!selectedId) {
      setNotice('Select a delivery address to continue.')
      return
    }
    goTo('#/checkout/payment')
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h1>Your cart is empty</h1>
        <p>Add something to your cart before checking out.</p>
        <a className="btn btn--primary" href="#/ethnic-wear/sarees">Continue Shopping</a>
      </div>
    )
  }

  return (
    <CheckoutLayout
      step={0}
      lines={cart}
      summaryFooter={
        <>
          <button type="button" className="btn btn--primary btn--block order-summary__cta" onClick={continueToPayment}>
            Continue to Payment
          </button>
          <a className="order-summary__continue" href="#/cart">
            ← Back to cart
          </a>
        </>
      }
    >
      <div className="checkout-address">
        <div className="checkout-address__head">
          <h1>Delivery Address</h1>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setMode({ type: 'new' })}>
            + Add New Address
          </button>
        </div>

        <fieldset className="address-list">
          <legend className="visually-hidden">Saved addresses</legend>
          {addresses.map((a) => (
            <AddressCard
              key={a.id}
              address={a}
              selected={selectedId === a.id}
              onSelect={(id) => {
                dispatch(selectAddress(id))
                setMode(null)
                setNotice('')
              }}
              onEdit={(id) => setMode({ type: 'edit', id })}
              onRemove={(id) => {
                dispatch(removeAddress(id))
                if (mode?.id === id) setMode(null)
              }}
              onSetDefault={(id) => dispatch(setDefaultAddress(id))}
            />
          ))}
        </fieldset>

        {addresses.length === 0 && <p className="checkout-address__empty">No saved addresses. Add one to continue.</p>}

        <label className={`address-option${mode?.type === 'different' ? ' is-selected' : ''}`}>
          <input
            type="radio"
            name="delivery-mode"
            checked={mode?.type === 'different'}
            onChange={() => setMode({ type: 'different' })}
          />
          Deliver to a different address
        </label>

        {mode && (
          <div className="checkout-address__form">
            <h2>
              {mode.type === 'edit' ? 'Edit address' : mode.type === 'different' ? 'Deliver to a different address' : 'New address'}
            </h2>
            <AddressForm
              key={`${mode.type}-${mode.id ?? 'new'}`}
              initial={editing ? Object.fromEntries(FIELDS.map((f) => [f, editing[f] ?? ''])) : undefined}
              submitLabel={mode.type === 'edit' ? 'Update Address' : 'Save Address'}
              showDefaultOption={mode.type !== 'different'}
              onSubmit={saveAddress}
              onCancel={() => setMode(null)}
            />
          </div>
        )}

        <p className="checkout-address__notice" role="status" aria-live="polite">
          {notice}
        </p>
      </div>
    </CheckoutLayout>
  )
}
