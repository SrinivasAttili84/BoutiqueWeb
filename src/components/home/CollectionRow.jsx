import { useStore } from '../../store/useStore'
import { HeartIcon } from '../layout/icons'

/* Horizontal row of product tiles under the "Our Collections" heading. */
export default function CollectionRow({ products }) {
  const { wishlist, toggleWishlist } = useStore()

  return (
    <section className="collections" aria-labelledby="collections-heading">
      <header className="collections__head">
        <span className="collections__rule" aria-hidden="true" />
        <h2 id="collections-heading">Our Collections</h2>
        <span className="collections__rule" aria-hidden="true" />
        <a className="collections__view-all" href="#/ethnic-wear/sarees">
          View All <span aria-hidden="true">→</span>
        </a>
      </header>

      <ul className="collections__row">
        {products.map((p) => {
          const saved = wishlist.some((i) => i.id === p.id)
          return (
            <li key={p.id} className="collection-tile">
              <a href={`#/product/${p.id}`} className="collection-tile__media">
                {p.images?.[0] ? <img src={p.images[0]} alt={p.name} /> : <span className="collection-tile__pending">Photo to be added</span>}
              </a>
              <button
                type="button"
                className={`collection-tile__wishlist${saved ? ' is-active' : ''}`}
                aria-pressed={saved}
                aria-label={saved ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
                onClick={() => toggleWishlist(p)}
              >
                <HeartIcon width={16} height={16} />
              </button>
              <a href={`#/product/${p.id}`} className="collection-tile__name">
                {p.name}
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
