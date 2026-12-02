import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch, useSelector } from 'react-redux'
import Breadcrumb from '../components/common/Breadcrumb'
import { signInSchema } from '../account/schema'
import { signIn } from '../store/authSlice'
import { goTo } from '../utils/navigate'
import './account.css'

/* Sign in with a registered email. The password is checked for presence only (mock). */
export default function SignInPage() {
  const dispatch = useDispatch()
  const users = useSelector((s) => s.auth.users)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(signInSchema), defaultValues: { email: '', password: '' } })

  const onSubmit = ({ email }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())
    if (!exists) {
      setError('email', { message: 'No account found for this email. Create an account below.' })
      return
    }
    dispatch(signIn(email.trim()))
    goTo('#/account')
  }

  return (
    <div className="auth-page">
      <div className="auth-page__inner">
        <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'Sign In' }]} />
        <div className="auth-card">
          <h1>Sign In</h1>
          <p className="auth-card__lead">Welcome back. Sign in to see your orders and saved items.</p>

          <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className={`field${errors.email ? ' has-error' : ''}`}>
              <span className="field__label">Email address</span>
              <input
                type="email"
                autoComplete="email"
                className={`input${errors.email ? ' input--error' : ''}`}
                {...register('email')}
              />
              {errors.email && <span className="field__error" role="alert">{errors.email.message}</span>}
            </label>

            <label className={`field${errors.password ? ' has-error' : ''}`}>
              <span className="field__label">Password</span>
              <input
                type="password"
                autoComplete="current-password"
                className={`input${errors.password ? ' input--error' : ''}`}
                {...register('password')}
              />
              {errors.password && <span className="field__error" role="alert">{errors.password.message}</span>}
            </label>

            <button type="submit" className="btn btn--primary btn--block" disabled={isSubmitting}>
              Sign In
            </button>
          </form>

          <p className="auth-card__switch">
            New to MEGONIX? <a href="#/register">Create an account</a>
          </p>
        </div>
      </div>
    </div>
  )
}
