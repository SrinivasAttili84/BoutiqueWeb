import { useState } from 'react'
import { FOOTER_LINKS, LEGAL_LINKS, SOCIAL_LINKS } from '../../data/siteNav'
import Logo from './Logo'
import { FacebookIcon, InstagramIcon, PinterestIcon, YouTubeIcon } from './icons'

const SOCIAL_ICONS = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  Pinterest: PinterestIcon,
  YouTube: YouTubeIcon,
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function FooterColumn({ title, links }) {
  return (
    <nav className="site-footer__col" aria-label={title}>
      <h3 className="site-footer__heading">{title}</h3>
      <ul className="site-footer__links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  // Newsletter is not connected to a provider yet; only validates input locally.
  const handleSubscribe = (e) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus('Thank you for subscribing.')
      setEmail('')
    } else {
      setStatus('Please enter a valid email address.')
    }
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Logo className="site-footer__logo" />
          <p className="site-footer__tagline">Timeless elegance, crafted for the modern woman.</p>
        </div>

        <FooterColumn title={FOOTER_LINKS.shop.title} links={FOOTER_LINKS.shop.links} />
        <FooterColumn title={FOOTER_LINKS.help.title} links={FOOTER_LINKS.help.links} />

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Connect</h3>
          <ul className="site-footer__social" aria-label="Social media">
            {SOCIAL_LINKS.map((s) => {
              const Icon = SOCIAL_ICONS[s.label]
              return (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <Icon />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">Subscribe to our newsletter</h3>
          <form className="site-footer__newsletter" onSubmit={handleSubscribe} noValidate>
            <label htmlFor="newsletter-email" className="visually-hidden">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              className="input site-footer__newsletter-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="site-footer__submit" aria-label="Subscribe">
              <ArrowRight />
            </button>
          </form>
          <p className="site-footer__status" role="status" aria-live="polite">
            {status}
          </p>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} MEGONIX. All rights reserved.</p>
        <ul className="site-footer__legal">
          {LEGAL_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
