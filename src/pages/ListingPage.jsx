import { useMemo, useState } from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import ProductCard from '../components/product/ProductCard'
import { PRICE_BANDS, SAREE_CATEGORIES, SAREE_COLOURS, SAREE_SIZES } from '../data/sarees'
import './listing.css'

const EMPTY_FILTERS = { categories: [], priceBands: [], colours: [], sizes: [] }

const SORT_LABELS = [
  ['price-asc', 'Price: Low to High'],
  ['price-desc', 'Price: High to Low'],
  ['rating', 'Customer Rating'],
  ['discount', 'Biggest Discount'],
]

const toggleIn = (list, value) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value]

const discountOf = (p) => 1 - p.price / p.mrp

function sortProducts(items, sort) {
  const copy = [...items]
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating)
    case 'discount':
      return copy.sort((a, b) => discountOf(b) - discountOf(a))
    default:
      return copy
  }
}

/*
 * Shared listing page for Sarees, Search and categories.
 * Props: products (already scoped to the page), title, subtitle, breadcrumb,
 * banner (show the hero banner), emptyMessage.
 */
export default function ListingPage({
  products,
  title,
  subtitle,
  breadcrumb,
  banner = false,
  emptyMessage,
  countLabel,
  categories = SAREE_CATEGORIES,
  relevanceLabel = 'Popularity',
  bannerImage,
}) {
  const sortOptions = [{ value: 'popularity', label: relevanceLabel }, ...SORT_LABELS.map(([value, label]) => ({ value, label }))]
  const [draft, setDraft] = useState(EMPTY_FILTERS)
  const [applied, setApplied] = useState(EMPTY_FILTERS)
  const [sort, setSort] = useState('popularity')
  const [view, setView] = useState('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const results = useMemo(() => {
    const filtered = products.filter((p) => {
      if (applied.categories.length && !applied.categories.includes(p.category)) return false
      if (applied.priceBands.length) {
        const inBand = applied.priceBands.some((i) => {
          const band = PRICE_BANDS[i]
          return p.price >= band.min && p.price < band.max
        })
        if (!inBand) return false
      }
      if (applied.colours.length && !applied.colours.includes(p.colour)) return false
      if (applied.sizes.length && !p.sizes.some((s) => applied.sizes.includes(s))) return false
      return true
    })
    return sortProducts(filtered, sort)
  }, [products, applied, sort])

  const applyFilters = () => {
    setApplied(draft)
    setFiltersOpen(false)
  }

  const clearAll = () => {
    setDraft(EMPTY_FILTERS)
    setApplied(EMPTY_FILTERS)
  }

  return (
    <div className="listing-page">
      {banner && (
        <section className="listing-banner" aria-labelledby="listing-title">
          <div className="listing-banner__text">
            <h1 id="listing-title">{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </div>
          {bannerImage && <img className="listing-banner__image" src={bannerImage} alt="" />}
        </section>
      )}

      <div className="listing-page__inner">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        {!banner && <h1 className="listing-page__title">{title}</h1>}

        <div className="listing-toolbar">
          <p className="listing-toolbar__count">
            {countLabel ? countLabel(results.length) : `${results.length} ${results.length === 1 ? 'product' : 'products'}`}
          </p>

          <div className="listing-toolbar__controls">
            <button
              type="button"
              className="btn btn--secondary btn--sm listing-toolbar__filter-toggle"
              aria-expanded={filtersOpen}
              aria-controls="listing-filters"
              onClick={() => setFiltersOpen((v) => !v)}
            >
              Filters
            </button>

            <label className="listing-sort">
              <span>Sort by:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="listing-view" role="group" aria-label="Product view">
              <button
                type="button"
                aria-pressed={view === 'grid'}
                className={view === 'grid' ? 'is-active' : ''}
                onClick={() => setView('grid')}
              >
                Grid
              </button>
              <button
                type="button"
                aria-pressed={view === 'list'}
                className={view === 'list' ? 'is-active' : ''}
                onClick={() => setView('list')}
              >
                List
              </button>
            </div>
          </div>
        </div>

        <div className="listing-layout">
          <aside
            id="listing-filters"
            className={`listing-filters${filtersOpen ? ' is-open' : ''}`}
            aria-label="Product filters"
          >
            <h2 className="listing-filters__title">Filters</h2>

            <fieldset className="filter-group">
              <legend>Category</legend>
              {categories.map((c) => (
                <label key={c} className="filter-check">
                  <input
                    type="checkbox"
                    checked={draft.categories.includes(c)}
                    onChange={() => setDraft((d) => ({ ...d, categories: toggleIn(d.categories, c) }))}
                  />
                  {c}
                </label>
              ))}
            </fieldset>

            <fieldset className="filter-group">
              <legend>Price Range</legend>
              {PRICE_BANDS.map((b, i) => (
                <label key={b.label} className="filter-check">
                  <input
                    type="checkbox"
                    checked={draft.priceBands.includes(i)}
                    onChange={() => setDraft((d) => ({ ...d, priceBands: toggleIn(d.priceBands, i) }))}
                  />
                  {b.label}
                </label>
              ))}
            </fieldset>

            <fieldset className="filter-group">
              <legend>Color</legend>
              <div className="colour-options">
                {SAREE_COLOURS.map((c) => (
                  <label key={c.name} className="colour-option" title={c.name}>
                    <input
                      type="checkbox"
                      checked={draft.colours.includes(c.name)}
                      onChange={() => setDraft((d) => ({ ...d, colours: toggleIn(d.colours, c.name) }))}
                    />
                    <span className="colour-option__swatch" style={{ background: c.hex }} aria-hidden="true" />
                    <span className="visually-hidden">{c.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="filter-group">
              <legend>Size</legend>
              {SAREE_SIZES.map((s) => (
                <label key={s} className="filter-check">
                  <input
                    type="checkbox"
                    checked={draft.sizes.includes(s)}
                    onChange={() => setDraft((d) => ({ ...d, sizes: toggleIn(d.sizes, s) }))}
                  />
                  {s}
                </label>
              ))}
            </fieldset>

            <div className="listing-filters__actions">
              <button type="button" className="btn btn--primary btn--block" onClick={applyFilters}>
                Apply Filters
              </button>
              <button type="button" className="btn btn--outline btn--block" onClick={clearAll}>
                Clear All
              </button>
            </div>
          </aside>

          <section className="listing-results" aria-label="Product listing">
            {results.length === 0 ? (
              <p className="listing-empty">{emptyMessage ?? 'No products match these filters. Try clearing some filters.'}</p>
            ) : (
              <div className={`product-grid product-grid--${view}`}>
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
