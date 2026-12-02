/* MEGONIX lotus mark, wordmark and tagline. Links to the home route. */
function LotusMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 48 40" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M24 34c-7-3-10-9-10-16 0-4 2-9 10-14 8 5 10 10 10 14 0 7-3 13-10 16Z" />
        <path d="M24 34c-12-1-18-7-18-14 0-3 2-7 7-9 4 4 6 9 6 14" />
        <path d="M24 34c12-1 18-7 18-14 0-3-2-7-7-9-4 4-6 9-6 14" />
        <path d="M24 34v-10" />
      </g>
    </svg>
  )
}

export default function Logo({ className = '' }) {
  return (
    <a href="#/" className={`logo-wordmark ${className}`.trim()} aria-label="MEGONIX home">
      <LotusMark />
      <span className="logo-wordmark__name">MEGONIX</span>
      <span className="logo-wordmark__tag">Fashion · Style · Joy</span>
    </a>
  )
}
