import { goTo } from '../../utils/navigate'
import { useStore } from '../../store/useStore'
import Logo from './Logo'
import Navigation from './Navigation'
import { BagIcon, HeartIcon, SearchIcon, UserIcon } from './icons'

function CountBadge({ count, label }) {
  if (!count) return null
  return (
    <span className="site-header__badge" aria-label={`${count} ${label}`}>
      {count > 99 ? '99+' : count}
    </span>
  )
}

export default function Header({ searchQuery = '' }) {
  const { wishlistCount, cartCount } = useStore()

  const handleSearch = (e) => {
    e.preventDefault()
    const term = new FormData(e.currentTarget).get('q').trim()
    if (term) {
      goTo(`#/search?q=${encodeURIComponent(term)}`)
    }
  }

  return (
    <header className="site-header">
      <div className="site-header__top">
        <Logo />

        <form className="site-header__search" role="search" onSubmit={handleSearch}>
          <label htmlFor="site-search" className="visually-hidden">
            Search MEGONIX
          </label>
          <SearchIcon className="site-header__search-icon" />
          <input
            id="site-search"
            type="search"
            className="site-header__search-input"
            placeholder="Search sarees, kurtas, dresses…"
            name="q"
            key={searchQuery}
            defaultValue={searchQuery}
          />
        </form>

        <div className="site-header__actions">
          <a href="#/account" className="site-header__action" aria-label="Account">
            <UserIcon />
            <span className="site-header__action-label">Account</span>
          </a>
          <a href="#/wishlist" className="site-header__action" aria-label="Wishlist">
            <span className="site-header__icon-wrap">
              <HeartIcon />
              <CountBadge count={wishlistCount} label="items in wishlist" />
            </span>
            <span className="site-header__action-label">Wishlist</span>
          </a>
          <a href="#/cart" className="site-header__action" aria-label="Shopping cart">
            <span className="site-header__icon-wrap">
              <BagIcon />
              <CountBadge count={cartCount} label="items in cart" />
            </span>
            <span className="site-header__action-label">Cart</span>
          </a>
        </div>
      </div>

      <div className="site-header__nav">
        <Navigation />
      </div>
    </header>
  )
}
