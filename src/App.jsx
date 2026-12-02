import SiteLayout from './layouts/SiteLayout'
import HomePage from './pages/HomePage'
import ListingPage from './pages/ListingPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutAddressPage from './pages/CheckoutAddressPage'
import CheckoutPaymentPage from './pages/CheckoutPaymentPage'
import CheckoutReviewPage from './pages/CheckoutReviewPage'
import WishlistPage from './pages/WishlistPage'
import SignInPage from './pages/SignInPage'
import RegisterPage from './pages/RegisterPage'
import AccountPage from './pages/AccountPage'
import Breadcrumb from './components/common/Breadcrumb'
import sareesBanner from './assets/banners/sarees.jpg'
import { SAREES } from './data/sarees'
import { CATALOGUE, CATALOGUE_CATEGORIES, CATEGORY_SLUGS, searchProducts } from './data/catalogue'
import { useHashPath } from './hooks/useHashPath'

const toTitle = (slug) =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
    .replace('Suits', '& Suits')
    .replace('Scarves', '& Scarves')

const SAREE_CRUMBS = [
  { label: 'Home', href: '#/' },
  { label: 'Ethnic Wear', href: '#/ethnic-wear' },
  { label: 'Sarees' },
]

function SareesListing() {
  return (
    <ListingPage
      products={SAREES}
      banner
      bannerImage={sareesBanner}
      title="Sarees"
      subtitle="Grace in every drape"
      breadcrumb={SAREE_CRUMBS}
      countLabel={(n) => `${n} Products`}
    />
  )
}

function SearchResults({ query }) {
  const term = query.trim()
  const matches = term ? searchProducts(term) : []
  return (
    <ListingPage
      products={matches}
      title={term ? `Search Results for “${term}”` : 'Search'}
      breadcrumb={[{ label: 'Home', href: '#/' }, { label: 'Search' }]}
      countLabel={(n) => `${n} Results Found`}
      categories={CATALOGUE_CATEGORIES}
      relevanceLabel="Relevance"
      emptyMessage={term ? `No results for “${term}”. Try another search.` : 'Type a term in the search bar to find sarees, kurtis, dresses and more.'}
    />
  )
}

function CategoryPage({ slug }) {
  const category = CATEGORY_SLUGS[slug] ?? toTitle(slug)
  const products = CATALOGUE.filter((p) => p.category === category)
  return (
    <ListingPage
      products={products}
      title={category}
      breadcrumb={[{ label: 'Home', href: '#/' }, { label: category }]}
      countLabel={(n) => `${n} Products`}
      categories={CATALOGUE_CATEGORIES}
      emptyMessage={`New ${category} are coming soon.`}
    />
  )
}

function ComingSoon({ path }) {
  const label = toTitle(path.split('/').filter(Boolean).pop() || 'Page')
  return (
    <div className="coming-soon">
      <Breadcrumb items={[{ label: 'Home', href: '#/' }, { label }]} />
      <h1>{label}</h1>
      <p>This page is coming soon.</p>
      <a className="btn btn--primary" href="#/">
        Back to Home
      </a>
    </div>
  )
}

function App() {
  const path = useHashPath()
  const [pathname, query = ''] = path.split('?')
  const params = new URLSearchParams(query)
  const productMatch = pathname.match(/^\/product\/([^/]+)$/)
  const categoryMatch = pathname.match(/^\/category\/([^/]+)$/)

  let page
  if (pathname === '/' || pathname === '') page = <HomePage />
  else if (pathname === '/ethnic-wear/sarees') page = <SareesListing />
  else if (productMatch) page = <ProductDetailPage key={productMatch[1]} id={productMatch[1]} />
  else if (pathname === '/search') page = <SearchResults query={params.get('q') ?? ''} />
  else if (categoryMatch) page = <CategoryPage slug={categoryMatch[1]} />
  else if (pathname === '/cart') page = <CartPage />
  else if (pathname === '/wishlist') page = <WishlistPage />
  else if (pathname === '/signin') page = <SignInPage />
  else if (pathname === '/register') page = <RegisterPage />
  else if (pathname === '/account') page = <AccountPage />
  else if (pathname === '/checkout/address') page = <CheckoutAddressPage />
  else if (pathname === '/checkout/payment') page = <CheckoutPaymentPage />
  else if (pathname === '/checkout/review') page = <CheckoutReviewPage />
  else page = <ComingSoon path={pathname} />

  return <SiteLayout searchQuery={pathname === '/search' ? params.get('q') ?? '' : ''}>{page}</SiteLayout>
}

export default App
