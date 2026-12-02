import { useEffect, useState } from 'react'
import hero1 from '../../assets/home/hero-1.jpg'
import hero2 from '../../assets/home/hero-2.jpg'
import hero3 from '../../assets/home/hero-3.jpg'

const SLIDES = [
  { image: hero1, eyebrow: 'Step into Elegance', title: 'Fashion', titleLine2: 'for Every You', text: 'Discover the latest styles in ethnic, western and fusion wear.', cta: 'Explore Collection', href: '#/ethnic-wear/sarees' },
  { image: hero2, eyebrow: 'New Season', title: 'Grace', titleLine2: 'in Every Drape', text: 'Handwoven sarees and festive edits for every celebration.', cta: 'Shop Sarees', href: '#/ethnic-wear/sarees' },
  { image: hero3, eyebrow: 'Western Edit', title: 'Dresses', titleLine2: 'for Every Mood', text: 'Easy silhouettes and statement pieces for modern days.', cta: 'Shop Western', href: '#/category/western-wear' },
]

const INTERVAL_MS = 6000

/* Hero banner: copy on the left, photograph on the right, arrows and dots below. */
export default function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = SLIDES.length

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS)
    return () => clearInterval(id)
  }, [paused, count])

  const slide = SLIDES[index]
  const go = (delta) => setIndex((i) => (i + delta + count) % count)

  return (
    <section
      className="home-hero"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="home-hero__copy">
        <p className="home-hero__eyebrow">{slide.eyebrow}</p>
        <h1 className="home-hero__title">
          {slide.title}
          <br />
          {slide.titleLine2}
          <span className="home-hero__heart" aria-hidden="true">♡</span>
        </h1>
        <p className="home-hero__text">{slide.text}</p>
        <a className="btn btn--primary home-hero__cta" href={slide.href}>
          {slide.cta} <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="home-hero__media" aria-live="polite">
        {/* Hero model photograph goes here once supplied. */}
        {slide.image ? <img src={slide.image} alt="" /> : <span className="home-hero__media-pending">Photo to be added</span>}
      </div>

      <button type="button" className="home-hero__arrow home-hero__arrow--prev" aria-label="Previous slide" onClick={() => go(-1)}>
        ‹
      </button>
      <button type="button" className="home-hero__arrow home-hero__arrow--next" aria-label="Next slide" onClick={() => go(1)}>
        ›
      </button>

      <div className="home-hero__dots" role="tablist" aria-label="Choose slide">
        {SLIDES.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}`}
            className={`home-hero__dot${i === index ? ' is-active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  )
}
