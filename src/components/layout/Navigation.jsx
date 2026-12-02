import { useState } from 'react'
import { CATEGORY_NAV } from '../../data/siteNav'
import { useHashPath } from '../../hooks/useHashPath'
import { CloseIcon, MenuIcon } from './icons'

function Chevron() {
  return (
    <svg className="site-nav__chevron" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* Category navigation with dropdowns. Desktop: hover or click opens a menu.
   Mobile: a toggled drawer, with each dropdown expanding in place. */
export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openItem, setOpenItem] = useState(null)
  const currentPath = useHashPath()

  const isActive = (href) => currentPath === href.replace(/^#/, '')
  const closeAll = () => {
    setMenuOpen(false)
    setOpenItem(null)
  }

  return (
    <nav className="site-nav" aria-label="Categories">
      <button
        type="button"
        className="site-nav__toggle"
        aria-expanded={menuOpen}
        aria-controls="site-nav-list"
        onClick={() => setMenuOpen((v) => !v)}
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
        <span>{menuOpen ? 'Close menu' : 'Menu'}</span>
      </button>

      <ul id="site-nav-list" className={`site-nav__list${menuOpen ? ' is-open' : ''}`}>
        {CATEGORY_NAV.map((item, index) => {
          const hasChildren = Boolean(item.children)
          const expanded = openItem === index
          return (
            <li
              key={item.label}
              className={`site-nav__item${expanded ? ' is-expanded' : ''}`}
              onMouseEnter={hasChildren ? () => setOpenItem(index) : undefined}
              onMouseLeave={hasChildren ? () => setOpenItem(null) : undefined}
            >
              <a
                href={item.href}
                className={`site-nav__link${isActive(item.href) ? ' is-active' : ''}`}
                aria-current={isActive(item.href) ? 'page' : undefined}
                aria-expanded={hasChildren ? expanded : undefined}
                onClick={(e) => {
                  if (hasChildren && window.matchMedia('(max-width: 767px)').matches) {
                    e.preventDefault()
                    setOpenItem(expanded ? null : index)
                  } else {
                    closeAll()
                  }
                }}
              >
                {item.label}
                {hasChildren && <Chevron />}
              </a>
              {hasChildren && (
                <ul className="site-nav__dropdown">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <a href={child.href} onClick={closeAll}>
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
