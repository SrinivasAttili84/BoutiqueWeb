import { useDispatch, useSelector } from 'react-redux'
import Breadcrumb from '../components/common/Breadcrumb'
import { signOut } from '../store/authSlice'
import { useStore } from '../store/useStore'
import { goTo } from '../utils/navigate'
import { formatINR } from '../utils/price'
import './account.css'

/* Account overview for the signed-in user. Shows signed-out prompt otherwise. */
export default function AccountPage() {
  const dispatch = useDispatch()
  const user = useSelector((s) => s.auth.users.find((u) => u.id === s.auth.currentUserId))
  const addresses = useSelector((s) => s.addresses.items)
  const placedOrder = useSelector((s) => s.checkout.placedOrder)
  const { cartCount, wishlistCount } = useStore()

  if (!user) {
    return (
      <div className="auth-page">
        <div className="auth-page__inner">
          <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'My Account' }]} />
          <div className="auth-card">
            <h1>My Account</h1>
            <p className="auth-card__lead">Sign in to view your orders, addresses and saved items.</p>
            <div className="account-actions">
              <a className="btn btn--primary" href="#/signin">Sign In</a>
              <a className="btn btn--outline" href="#/register">Create Account</a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const handleSignOut = () => {
    dispatch(signOut())
    goTo('#/')
  }

  const links = [
    { label: 'My Orders', value: placedOrder ? `Last order ${placedOrder.id}, ${formatINR(placedOrder.total)}` : 'No orders yet', href: '#/checkout/review' },
    { label: 'Wishlist', value: `${wishlistCount} saved`, href: '#/wishlist' },
    { label: 'Address Book', value: `${addresses.length} saved`, href: '#/checkout/address' },
    { label: 'Cart', value: `${cartCount} items`, href: '#/cart' },
  ]

  return (
    <div className="auth-page">
      <div className="auth-page__inner">
        <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'My Account' }]} />

        <section className="account-profile">
          <div>
            <h1>Hello, {user.name.split(' ')[0]}</h1>
            <p>{user.name}</p>
            <p>{user.email}</p>
            {user.mobile && <p>Mobile: {user.mobile}</p>}
          </div>
          <button type="button" className="btn btn--ghost" onClick={handleSignOut}>
            Sign Out
          </button>
        </section>

        <ul className="account-links">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="account-link">
                <span className="account-link__label">{l.label}</span>
                <span className="account-link__value">{l.value}</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
