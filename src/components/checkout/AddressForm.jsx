import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { addressSchema, INDIAN_STATES } from '../../checkout/schema'

const EMPTY = { name: '', phone: '', pincode: '', line1: '', landmark: '', city: '', state: '' }

function Field({ label, error, children }) {
  return (
    <label className={`field${error ? ' has-error' : ''}`}>
      <span className="field__label">{label}</span>
      {children}
      {error && <span className="field__error" role="alert">{error}</span>}
    </label>
  )
}

/* Add, edit or add-for-this-order address form. Validated with Zod via React Hook Form. */
export default function AddressForm({ initial, submitLabel = 'Save Address', showDefaultOption = false, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: { ...EMPTY, ...(initial ?? {}), makeDefault: false },
    mode: 'onTouched',
  })

  const submit = (values) => {
    const { makeDefault, ...address } = values
    onSubmit(address, { makeDefault: Boolean(makeDefault) })
  }

  return (
    <form className="address-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="address-form__grid">
        <Field label="Full name" error={errors.name?.message}>
          <input className={`input${errors.name ? ' input--error' : ''}`} autoComplete="name" {...register('name')} />
        </Field>
        <Field label="Mobile number" error={errors.phone?.message}>
          <input className={`input${errors.phone ? ' input--error' : ''}`} inputMode="numeric" autoComplete="tel" {...register('phone')} />
        </Field>
        <Field label="Pincode" error={errors.pincode?.message}>
          <input className={`input${errors.pincode ? ' input--error' : ''}`} inputMode="numeric" autoComplete="postal-code" {...register('pincode')} />
        </Field>
        <Field label="House no., building, street" error={errors.line1?.message}>
          <input className={`input${errors.line1 ? ' input--error' : ''}`} autoComplete="address-line1" {...register('line1')} />
        </Field>
        <Field label="Landmark (optional)" error={errors.landmark?.message}>
          <input className="input" {...register('landmark')} />
        </Field>
        <Field label="City" error={errors.city?.message}>
          <input className={`input${errors.city ? ' input--error' : ''}`} autoComplete="address-level2" {...register('city')} />
        </Field>
        <Field label="State" error={errors.state?.message}>
          <select className={`input${errors.state ? ' input--error' : ''}`} {...register('state')}>
            <option value="">Select state</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {showDefaultOption && (
        <label className="address-form__default">
          <input type="checkbox" {...register('makeDefault')} />
          Make this my default address
        </label>
      )}

      <div className="address-form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
