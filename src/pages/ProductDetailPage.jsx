import { useState } from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import ServiceBenefits from '../components/common/ServiceBenefits'
import StarRating from '../components/product/StarRating'
import { HeartIcon } from '../components/layout/icons'
import { SAREE_COLOURS } from '../data/sarees'
import { findProduct } from '../data/catalogue'
import { useStore } from '../store/useStore'
import { discountPercent, formatINR } from '../utils/price'
import './product-detail.css'

const TABS = [
  { id: 'details', label: 'Product Details' },
  { id: 'shipping', label: 'Shipping & Returns' },
  { id: 'reviews', label: 'Reviews' },
]

const SLOT_COUNT = 5
const MAX_QTY = 5

function ImageSlot({ src, alt }) {
  return src ? (
    <img src={src} alt={alt} />
  ) : (
    <span className="pd-media-pending">Photo to be added</span>
  )
}

export default function ProductDetailPage({ id }) {
  const product = findProduct(id)
  const { wishlist, toggleWishlist, addToCart } = useStore()

  const [activeImage, setActiveImage] = useState(0)
  const [colour, setColour] = useState(product?.colour)
  const [size, setSize] = useState(product?.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState('details')
  const [notice, setNotice] = useState('')

  if (!product) {
    return (
      <div className="pd-not-found">
        <h1>We couldn't find that saree</h1>
        <p>It may have been removed. Browse our collections instead.</p>
        <a className="btn btn--primary" href="#/">
          Back to Home
        </a>
      </div>
    )
  }

  const off = discountPercent(product.price, product.mrp)
  const inWishlist = wishlist.some((i) => i.id === product.id)
  const images = product.images.length ? product.images : Array(SLOT_COUNT).fill(null)
  const colourDetails = SAREE_COLOURS.filter((c) => product.colourOptions.includes(c.name))

  const handleAddToCart = () => {
    addToCart(
      {
        id: `${product.id}__${colour}__${size}`,
        productId: product.id,
        name: product.name,
        price: product.price,
        mrp: product.mrp,
        image: product.images[0] ?? null,
        colour,
        size,
      },
      quantity,
    )
    setNotice(`Added ${quantity} × ${product.name} (${colour}, ${size}) to your cart.`)
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url })
        setNotice('Thanks for sharing.')
      } else {
        await navigator.clipboard.writeText(url)
        setNotice('Link copied to clipboard.')
      }
    } catch {
      setNotice('Sharing was cancelled.')
    }
  }

  return (
    <div className="pd-page">
      <div className="pd-page__inner">
        <Breadcrumb
          items={[
            { label: 'Home', href: '#/' },
            { label: product.category, href: `#/search?q=${encodeURIComponent(product.category)}` },
            { label: product.name },
          ]}
        />

        <section className="pd-main">
          {/* Gallery */}
          <div className="pd-gallery">
            <div className="pd-thumbs" role="tablist" aria-label="Product images" aria-orientation="vertical">
              {images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={activeImage === i}
                  aria-label={`Show image ${i + 1}`}
                  className={`pd-thumb${activeImage === i ? ' is-active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <ImageSlot src={src} alt="" />
                </button>
              ))}
            </div>
            <div className="pd-hero-image">
              <ImageSlot src={images[activeImage]} alt={product.name} />
              {off > 0 && <span className="pd-off-badge">{off}% OFF</span>}
            </div>
          </div>

          {/* Info */}
          <div className="pd-info">
            <h1 className="pd-title">{product.name}</h1>

            <div className="pd-rating">
              <StarRating value={product.rating} />
              <span>
                {product.rating.toFixed(1)} ({product.reviews.toLocaleString('en-IN')} reviews)
              </span>
            </div>

            <div className="pd-prices">
              <span className="pd-price">{formatINR(product.price)}</span>
              <span className="pd-mrp">{formatINR(product.mrp)}</span>
              {off > 0 && <span className="pd-discount-badge">{off}% off</span>}
            </div>
            <p className="pd-tax">Inclusive of all taxes</p>

            <p className="pd-description">{product.description}</p>

            <fieldset className="pd-option">
              <legend>
                Colour: <strong>{colour}</strong>
              </legend>
              <div className="pd-swatches">
                {colourDetails.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`pd-swatch${colour === c.name ? ' is-active' : ''}`}
                    style={{ background: c.hex }}
                    aria-label={c.name}
                    aria-pressed={colour === c.name}
                    title={c.name}
                    onClick={() => setColour(c.name)}
                  />
                ))}
              </div>
            </fieldset>

            <div className="pd-option pd-size-select">
              <label htmlFor="pd-size">
                Size: <strong>{size}</strong>
              </label>
              <select id="pd-size" value={size} onChange={(e) => setSize(e.target.value)}>
                {product.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="pd-qty">
              <span>Quantity</span>
              <div className="pd-qty__control">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <output aria-live="polite">{quantity}</output>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= MAX_QTY}
                  onClick={() => setQuantity((q) => Math.min(MAX_QTY, q + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="pd-actions">
              <button type="button" className="btn btn--primary btn--lg pd-actions__cart" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button
                type="button"
                className={`btn btn--secondary btn--lg${inWishlist ? ' is-saved' : ''}`}
                aria-pressed={inWishlist}
                onClick={() => toggleWishlist(product)}
              >
                <HeartIcon width={18} height={18} />
                {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
              <button type="button" className="btn btn--ghost btn--lg" onClick={handleShare}>
                Share
              </button>
            </div>

            <p className="pd-notice" role="status" aria-live="polite">
              {notice}
            </p>
          </div>
        </section>

        <ServiceBenefits />

        {/* Tabs */}
        <section className="pd-tabs" aria-label="Product information">
          <div className="pd-tabs__list" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                className={`pd-tabs__tab${tab === t.id ? ' is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.id === 'reviews' ? `Reviews (${product.reviews.toLocaleString('en-IN')})` : t.label}
              </button>
            ))}
          </div>

          <div id="panel-details" role="tabpanel" aria-labelledby="tab-details" hidden={tab !== 'details'} className="pd-tabs__panel">
            <ul className="pd-highlights">
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div id="panel-shipping" role="tabpanel" aria-labelledby="tab-shipping" hidden={tab !== 'shipping'} className="pd-tabs__panel">
            <p>Free standard shipping across India. Orders usually arrive within 4 to 7 working days.</p>
            <p>Returns are accepted within 7 days of delivery for unworn items in original packaging. Refunds go to your original payment method once the return is received.</p>
          </div>

          <div id="panel-reviews" role="tabpanel" aria-labelledby="tab-reviews" hidden={tab !== 'reviews'} className="pd-tabs__panel">
            <ul className="pd-reviews">
              {product.reviewList.map((r) => (
                <li key={r.name + r.date} className="pd-review">
                  <div className="pd-review__head">
                    <StarRating value={r.rating} />
                    <strong>{r.title}</strong>
                  </div>
                  <p>{r.text}</p>
                  <p className="pd-review__meta">
                    {r.name} · {r.date}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
