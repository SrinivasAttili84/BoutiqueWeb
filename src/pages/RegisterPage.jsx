import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch, useSelector } from 'react-redux'
import Breadcrumb from '../components/common/Breadcrumb'
import { registerSchema } from '../account/schema'
import { registerUser } from '../store/authSlice'
import { goTo } from '../utils/navigate'
import './account.css'

const FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'mobile', label: 'Mobile number', inputMode: 'numeric', autoComplete: 'tel' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  { name: 'confirmPassword', label: 'Confirm password', type: 'password', autoComplete: 'new-password' },
]

/* Create an account and sign in. Accounts are mock-only and kept in this browser. */
export default function RegisterPage() {
  const dispatch = useDispatch()
  const users = useSelector((s) => s.auth.users)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', mobile: '', password: '', confirmPassword: '' },
  })

  const onSubmit = (values) => {
    if (users.some((u) => u.email.toLowerCase() === values.email.trim().toLowerCase())) {
      setError('email', { message: 'An account with this email already exists. Sign in instead.' })
      return
    }
    dispatch(registerUser({ name: values.name.trim(), email: values.email.trim(), mobile: values.mobile.trim() }))
    goTo('#/account')
  }

  return (
    <div className="auth-page">
      <div className="auth-page__inner">
        <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'Create Account' }]} />
        <div className="auth-card">
          <h1>Create Account</h1>
          <p className="auth-card__lead">Save your details for faster checkout and keep track of your orders.</p>

          <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {FIELDS.map((f) => (
              <label key={f.name} className={`field${errors[f.name] ? ' has-error' : ''}`}>
                <span className="field__label">{f.label}</span>
                <input
                  type={f.type ?? 'text'}
                  inputMode={f.inputMode}
                  autoComplete={f.autoComplete}
                  className={`input${errors[f.name] ? ' input--error' : ''}`}
                  {...register(f.name)}
                />
                {errors[f.name] && <span className="field__error" role="alert">{errors[f.name].message}</span>}
              </label>
            ))}

            <button type="submit" className="btn btn--primary btn--block" disabled={isSubmitting}>
              Create Account
            </button>
          </form>

          <p className="auth-card__switch">
            Already have an account? <a href="#/signin">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  )
}
