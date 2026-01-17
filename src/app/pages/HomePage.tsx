import { Search, Code, Palette, Camera, Music, Briefcase, BookOpen, Zap, Heart, Wrench } from 'lucide-react';
import { BottomNav } from '@/app/components/BottomNav';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Development', icon: Code, color: 'bg-blue-50 text-blue-600' },
  { name: 'Design', icon: Palette, color: 'bg-purple-50 text-purple-600' },
  { name: 'Photography', icon: Camera, color: 'bg-pink-50 text-pink-600' },
  { name: 'Music', icon: Music, color: 'bg-indigo-50 text-indigo-600' },
  { name: 'Business', icon: Briefcase, color: 'bg-green-50 text-green-600' },
  { name: 'Writing', icon: BookOpen, color: 'bg-yellow-50 text-yellow-600' },
  { name: 'Marketing', icon: Zap, color: 'bg-orange-50 text-orange-600' },
  { name: 'Health', icon: Heart, color: 'bg-red-50 text-red-600' },
  { name: 'Other', icon: Wrench, color: 'bg-gray-50 text-gray-600' },
];

const mockPosts = [
  {
    id: 1,
    author: 'Sarah Chen',
    college: 'MIT',
    skill: 'React Development',
    content: 'Just finished building a responsive dashboard with React and TypeScript. Happy to share my learnings!',
    likes: 24,
    comments: 8,
    image: null
  },
  {
    id: 2,
    author: 'Alex Kumar',
    college: 'Stanford',
    skill: 'UI/UX Design',
    content: 'Created a minimalist design system for mobile apps. Anyone interested in collaborating?',
    likes: 42,
    comments: 15,
    image: null
  },
  {
    id: 3,
    author: 'Emma Wilson',
    college: 'Harvard',
    skill: 'Content Writing',
    content: 'Wrote a guide on SEO-friendly blog posts. Check it out and let me know your thoughts!',
    likes: 18,
    comments: 6,
    image: null
  }
];

export function HomePage() {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-100 z-40 px-4 py-4">
        <h1 className="text-2xl text-sky-500 mb-4">SKILLO</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search skills, people, or posts..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-0 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-6">
        <h2 className="text-lg mb-4 text-gray-900">Explore Skills</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                to={`/category/${category.name.toLowerCase()}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap ${category.color}`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{category.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Feed */}
      <div className="px-4 space-y-4">
        <h2 className="text-lg text-gray-900">Recent Activity</h2>
        
        {mockPosts.map((post) => (
          <div key={post.id} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center">
                <span className="text-sky-600">{post.author[0]}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900">{post.author}</h3>
                <p className="text-sm text-gray-500">{post.college} · {post.skill}</p>
              </div>
            </div>
            
            <p className="text-gray-700 mb-4">{post.content}</p>
            
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <button className="flex items-center gap-1 hover:text-sky-500 transition-colors">
                <Heart className="w-5 h-5" />
                <span>{post.likes}</span>
              </button>
              <button className="flex items-center gap-1 hover:text-sky-500 transition-colors">
                <span>💬</span>
                <span>{post.comments}</span>
              </button>
              <button className="flex items-center gap-1 hover:text-sky-500 transition-colors">
                <span>↗️</span>
                <span>Share</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
