import { useState, useRef } from 'react'

interface StarRatingProps {
  id: string | number
  initialRating?: number
  totalStars?: number
  onSave?: (rating: number) => void
}

export function StarRating({ id, initialRating = 0, totalStars = 5, onSave }: StarRatingProps) {
  const [committed, setCommitted] = useState(initialRating)
  const [hovered, setHovered] = useState(0)
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const display = hovered || committed

  const handleClick = (star: number) => {
    if (loading) return
    setCommitted(star)

    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        await fetch(`/api/ratings/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rating: star }),
        })
        onSave?.(star)
      } finally {
        setLoading(false)
      }
    }, 500)
  }

  const labels = ['Terrible', 'Bad', 'Okay', 'Good', 'Excellent']

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      {/* Stars row */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalStars }, (_, i) => {
          const star = i + 1
          const filled = star <= display
          return (
            <button
              key={star}
              disabled={loading}
              onClick={() => handleClick(star)}
              onMouseEnter={() => !loading && setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              aria-label={`Rate ${star} out of ${totalStars}`}
              className={[
                'w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-150',
                loading ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-110',
                star <= display ? 'text-amber-400' : 'text-gray-300',
              ].join(' ')}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-8 h-8"
                fill={filled ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={filled ? '0' : '1.5'}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>
          )
        })}
      </div>

      {/* Label */}
      <div className="h-5 flex items-center">
        {loading ? (
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Saving…
          </span>
        ) : committed > 0 ? (
          <span className="text-xs font-medium text-amber-500">
            {labels[committed - 1]}
          </span>
        ) : (
          <span className="text-xs text-gray-400">Tap to rate</span>
        )}
      </div>
    </div>
  )
}
