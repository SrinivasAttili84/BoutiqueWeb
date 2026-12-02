import './product.css'
import { useStore } from '../../store/useStore'
import { HeartIcon } from '../layout/icons'
import StarRating from './StarRating'
import { discountPercent, formatINR } from '../../utils/price'

/* Product card: image, wishlist, name, prices, discount, rating, add to cart. */
export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore()
  const inWishlist = wishlist.some((i) => i.id === product.id)
  const off = discountPercent(product.price, product.mrp)

  return (
    <article className="product-card">
      <div className="product-card__media">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        ) : (
          <span className="product-card__media-pending">Photo to be added</span>
        )}
        {off > 0 && <span className="product-card__off">{off}% OFF</span>}
        <button
          type="button"
          className={`product-card__wishlist${inWishlist ? ' is-active' : ''}`}
          aria-pressed={inWishlist}
          aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product)}
        >
          <HeartIcon width={18} height={18} />
        </button>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">
          <a href={`#/product/${product.id}`}>{product.name}</a>
        </h3>
        <p className="product-card__fabric">{product.fabric} · {product.colour}</p>

        <div className="product-card__rating">
          <StarRating value={product.rating} />
          <span className="product-card__reviews">({product.reviews})</span>
        </div>

        <div className="product-card__prices">
          <span className="product-card__price">{formatINR(product.price)}</span>
          <span className="product-card__mrp">{formatINR(product.mrp)}</span>
          {off > 0 && <span className="product-card__discount">{off}% off</span>}
        </div>

        <button
          type="button"
          className="btn btn--outline btn--block product-card__cart"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}
