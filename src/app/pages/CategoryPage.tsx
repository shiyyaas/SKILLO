import { ArrowLeft, Code, Palette, Camera, Music, Briefcase, BookOpen } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { BottomNav } from '@/app/components/BottomNav';

const categoryData: Record<string, any> = {
  development: {
    name: 'Development',
    icon: Code,
    subcategories: [
      { name: 'Web Development', icon: '🌐', count: 234 },
      { name: 'Mobile Development', icon: '📱', count: 189 },
      { name: 'Backend Development', icon: '⚙️', count: 156 },
      { name: 'DevOps', icon: '🔧', count: 98 },
      { name: 'Data Science', icon: '📊', count: 145 },
      { name: 'Machine Learning', icon: '🤖', count: 167 },
      { name: 'Game Development', icon: '🎮', count: 87 },
      { name: 'Blockchain', icon: '⛓️', count: 76 }
    ]
  },
  design: {
    name: 'Design',
    icon: Palette,
    subcategories: [
      { name: 'UI/UX Design', icon: '🎨', count: 312 },
      { name: 'Graphic Design', icon: '🖼️', count: 245 },
      { name: 'Illustration', icon: '✏️', count: 189 },
      { name: '3D Design', icon: '🎭', count: 134 },
      { name: 'Motion Graphics', icon: '🎬', count: 98 },
      { name: 'Brand Design', icon: '🏷️', count: 156 }
    ]
  },
  photography: {
    name: 'Photography',
    icon: Camera,
    subcategories: [
      { name: 'Portrait Photography', icon: '📸', count: 198 },
      { name: 'Landscape Photography', icon: '🏞️', count: 167 },
      { name: 'Product Photography', icon: '📦', count: 123 },
      { name: 'Photo Editing', icon: '✨', count: 234 },
      { name: 'Videography', icon: '🎥', count: 145 }
    ]
  }
};

export function CategoryPage() {
  const navigate = useNavigate();
  const { category } = useParams<{ category: string }>();
  
  const data = categoryData[category || 'development'] || categoryData.development;
  const CategoryIcon = data.icon;

  // All main categories for sidebar
  const mainCategories = [
    { name: 'Development', icon: Code, path: 'development' },
    { name: 'Design', icon: Palette, path: 'design' },
    { name: 'Photography', icon: Camera, path: 'photography' },
    { name: 'Music', icon: Music, path: 'music' },
    { name: 'Business', icon: Briefcase, path: 'business' },
    { name: 'Writing', icon: BookOpen, path: 'writing' }
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-100 z-40 px-4 py-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/')}
            className="p-2 -ml-2 hover:bg-gray-50 rounded-full"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl text-gray-900">{data.name}</h1>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar - Categories */}
        <div className="w-24 bg-gray-50 border-r border-gray-100 min-h-screen pt-4">
          {mainCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.path === category;
            
            return (
              <button
                key={cat.path}
                onClick={() => navigate(`/category/${cat.path}`)}
                className={`w-full flex flex-col items-center gap-2 py-4 ${
                  isActive ? 'bg-white border-l-4 border-sky-500' : ''
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'text-sky-500' : 'text-gray-400'}`} />
                <span className={`text-xs text-center px-2 ${isActive ? 'text-sky-500' : 'text-gray-600'}`}>
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 px-4 py-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <CategoryIcon className="w-8 h-8 text-sky-500" />
              <h2 className="text-2xl text-gray-900">{data.name}</h2>
            </div>
            <p className="text-gray-500">Choose a subcategory to explore</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {data.subcategories.map((sub: any) => (
              <button
                key={sub.name}
                className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-sky-500 hover:shadow-md transition-all text-left"
              >
                <div className="text-3xl mb-2">{sub.icon}</div>
                <h3 className="text-gray-900 mb-1">{sub.name}</h3>
                <p className="text-sm text-gray-500">{sub.count} members</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
