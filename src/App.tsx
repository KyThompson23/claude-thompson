import { Card } from './components/Card'
import { StarRating } from './components/StarRating'

const cards = [
  {
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80',
    category: 'Design',
    title: 'Exploring the Future of UI Design',
    description: 'A deep dive into modern design systems and how they shape the way we build digital products.',
    author: { name: 'Sarah Chen', date: 'Apr 12, 2026' },
    tags: ['UI/UX', 'Design System'],
    likes: 128,
  },
  {
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
    category: 'Development',
    title: 'Building Scalable React Applications',
    description: 'Best practices for structuring large-scale React apps with TypeScript and modern tooling.',
    author: { name: 'Alex Kim', date: 'Apr 18, 2026' },
    tags: ['React', 'TypeScript'],
    likes: 94,
    bookmarked: true,
  },
  {
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    category: 'Product',
    title: 'From Idea to Launch in 30 Days',
    description: 'A practical guide to shipping your MVP fast without sacrificing quality or user experience.',
    author: { name: 'Maya Patel', date: 'Apr 20, 2026' },
    tags: ['Product', 'Startup'],
    likes: 217,
  },
]

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-4 gap-16">
      {/* StarRating showcase */}
      <section className="w-full max-w-2xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Star Rating</h1>
          <p className="text-gray-500 text-sm">Rate uGift · Platzi Blog — Figma Design Implementation</p>
        </div>
        <div className="flex flex-wrap gap-6 justify-center">
          {/* Default — no rating */}
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-100 p-8 flex flex-col items-center gap-2 w-64">
            <p className="text-sm font-semibold text-gray-700 mb-1">Rate this article</p>
            <StarRating id="article-1" initialRating={0} />
          </div>
          {/* Pre-rated */}
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-100 p-8 flex flex-col items-center gap-2 w-64">
            <p className="text-sm font-semibold text-gray-700 mb-1">Your previous rating</p>
            <StarRating id="article-2" initialRating={4} />
          </div>
          {/* Full rating */}
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-100 p-8 flex flex-col items-center gap-2 w-64">
            <p className="text-sm font-semibold text-gray-700 mb-1">Top rated</p>
            <StarRating id="article-3" initialRating={5} />
          </div>
        </div>
      </section>

      {/* Card showcase */}
      <section className="w-full max-w-5xl">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Card UI Kit</h2>
          <p className="text-gray-500 text-sm">Community · Figma Design Implementation</p>
        </div>
        <div className="flex flex-wrap gap-6 justify-center">
          {cards.map((card, i) => (
            <Card key={i} {...card} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default App
