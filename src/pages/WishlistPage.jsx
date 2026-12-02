import Breadcrumb from '../components/common/Breadcrumb'
import { HeartIcon } from '../components/layout/icons'
import { findProduct } from '../data/catalogue'
import { useStore } from '../store/useStore'
import { discountPercent, formatINR } from '../utils/price'
import './wishlist.css'

/* Saved products. Add to Cart uses the full product so colour and size carry over. */
export default function WishlistPage() {
  const { wishlist, addToCart, toggleWishlist } = useStore()

  return (
    <div className="wishlist-page">
      <div className="wishlist-page__inner">
        <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label: 'Wishlist' }]} />

        <header className="wishlist-page__head">
          <h1>My Wishlist</h1>
          {wishlist.length > 0 && (
            <p>
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
            </p>
          )}
        </header>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <p>Your wishlist is empty. Tap the heart on any product to save it here.</p>
            <a className="btn btn--primary" href="#/ethnic-wear/sarees">
              Explore Sarees
            </a>
          </div>
        ) : (
          <ul className="wishlist-list" aria-label="Saved products">
            {wishlist.map((item) => {
              const product = findProduct(item.id)
              const off = discountPercent(item.price, item.mrp)
              return (
                <li key={item.id} className="wishlist-item">
                  <a className="wishlist-item__media" href={`#/product/${item.id}`}>
                    {item.image ? <img src={item.image} alt={item.name} /> : <span>Photo to be added</span>}
                  </a>

                  <div className="wishlist-item__info">
                    <h2>
                      <a href={`#/product/${item.id}`}>{item.name}</a>
                    </h2>
                    <div className="wishlist-item__prices">
                      <span className="wishlist-item__price">{formatINR(item.price)}</span>
                      <span className="wishlist-item__mrp">{formatINR(item.mrp)}</span>
                      {off > 0 && <span className="wishlist-item__off">{off}% OFF</span>}
                    </div>
                  </div>

                  <div className="wishlist-item__actions">
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => addToCart(product ?? item)}
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      className="wishlist-item__remove"
                      aria-label={`Remove ${item.name} from wishlist`}
                      aria-pressed="true"
                      onClick={() => toggleWishlist(product ?? item)}
                    >
                      <HeartIcon width={18} height={18} />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
