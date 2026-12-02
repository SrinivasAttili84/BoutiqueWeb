/* Five-star rating display. Supports half stars. */
export default function StarRating({ value, max = 5 }) {
  const stars = Array.from({ length: max }, (_, i) => {
    const fill = Math.min(1, Math.max(0, value - i))
    return fill
  })

  return (
    <span className="star-rating" role="img" aria-label={`Rated ${value} out of ${max}`}>
      {stars.map((fill, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id={`star-fill-${i}-${value}`} x1="0" x2="1" y1="0" y2="0">
              <stop offset={`${fill * 100}%`} stopColor="var(--color-gold)" />
              <stop offset={`${fill * 100}%`} stopColor="var(--color-border-default)" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4-4.7-4.4 6.4-.8z"
            fill={`url(#star-fill-${i}-${value})`}
          />
        </svg>
      ))}
    </span>
  )
}
