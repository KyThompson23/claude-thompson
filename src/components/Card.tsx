import { useState } from 'react'

interface CardProps {
  image?: string
  category?: string
  title?: string
  description?: string
  author?: {
    name: string
    avatar?: string
    date?: string
  }
  tags?: string[]
  likes?: number
  bookmarked?: boolean
}

export function Card({
  image = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80',
  category = 'Design',
  title = 'Exploring the Future of UI Design',
  description = 'A deep dive into modern design systems and how they shape the way we build digital products.',
  author = { name: 'Sarah Chen', date: 'Apr 12, 2026' },
  tags = ['UI/UX', 'Design System'],
  likes = 128,
  bookmarked = false,
}: CardProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(bookmarked)
  const [likeCount, setLikeCount] = useState(likes)

  const handleLike = () => {
    setLiked((v) => !v)
    setLikeCount((c) => (liked ? c - 1 : c + 1))
  }

  return (
    <div className="w-[340px] rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-100 hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-shadow duration-300">
      {/* Cover image */}
      <div className="relative h-[200px] overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Category badge */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-violet-600 shadow-sm">
          {category}
        </span>
        {/* Bookmark button */}
        <button
          onClick={() => setSaved((v) => !v)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors"
          aria-label={saved ? 'Remove bookmark' : 'Bookmark'}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={saved ? '#7c3aed' : 'none'}
            stroke={saved ? '#7c3aed' : '#6b7280'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tags */}
        <div className="flex gap-2 mb-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-600 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-[15px] font-bold text-gray-900 leading-snug mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
          {description}
        </p>

        {/* Divider */}
        <div className="h-px bg-gray-100 mb-4" />

        {/* Footer */}
        <div className="flex items-center justify-between">
          {/* Author */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {author.avatar ? (
                <img src={author.avatar} alt={author.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                author.name.charAt(0)
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800 leading-none mb-0.5">{author.name}</p>
              {author.date && (
                <p className="text-[11px] text-gray-400">{author.date}</p>
              )}
            </div>
          </div>

          {/* Like button */}
          <button
            onClick={handleLike}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-red-50 transition-colors group"
            aria-label="Like"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={liked ? '#ef4444' : 'none'}
              stroke={liked ? '#ef4444' : '#9ca3af'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className={`text-xs font-medium ${liked ? 'text-red-500' : 'text-gray-400'}`}>
              {likeCount}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
