import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import '../components/layout/layout.css'

/* Shared chrome for every page: header on top, footer at the bottom. */
export default function SiteLayout({ children, searchQuery = '' }) {
  return (
    <>
      <a href="#main-content" className="visually-hidden">
        Skip to content
      </a>
      <Header searchQuery={searchQuery} />
      <main id="main-content" className="site-main">
        {children}
      </main>
      <Footer />
    </>
  )
}
