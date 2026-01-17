import { Settings, Star, Trophy } from 'lucide-react';
import { BottomNav } from '@/app/components/BottomNav';

export function ProfilePage() {
  const skills = ['React', 'TypeScript', 'UI/UX Design', 'Figma', 'Node.js'];
  const achievements = [
    { name: 'Helpful Helper', description: '50+ helpful responses', icon: '🤝' },
    { name: 'Rising Star', description: '100+ likes received', icon: '⭐' },
    { name: 'Knowledge Sharer', description: '20+ posts shared', icon: '📚' }
  ];

  const posts = [
    { type: 'proof', title: 'React Dashboard Project', likes: 24 },
    { type: 'share', title: 'Top 10 TypeScript Tips', likes: 42 },
    { type: 'proof', title: 'UI/UX Case Study', likes: 18 }
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-100 z-40 px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl text-gray-900">Profile</h1>
        <button className="p-2 hover:bg-gray-50 rounded-full">
          <Settings className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      <div className="px-4 py-6">
        {/* Profile Header */}
        <div className="text-center mb-6">
          <div className="w-24 h-24 rounded-full bg-sky-100 flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl text-sky-600">SC</span>
          </div>
          <h2 className="text-2xl text-gray-900 mb-1">Sarah Chen</h2>
          <p className="text-gray-500 mb-2">Massachusetts Institute of Technology</p>
          <p className="text-gray-600 text-sm max-w-md mx-auto">
            Passionate about building beautiful web applications and sharing knowledge with the community.
          </p>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h3 className="text-lg text-gray-900 mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Portfolio Links */}
        <div className="mb-6">
          <h3 className="text-lg text-gray-900 mb-3">Portfolio</h3>
          <div className="flex gap-3">
            <button className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100">
              <span className="text-2xl">🔗</span>
            </button>
            <button className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100">
              <span className="text-2xl">💼</span>
            </button>
            <button className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100">
              <span className="text-2xl">🐙</span>
            </button>
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-5 h-5 text-gray-900" />
            <h3 className="text-lg text-gray-900">Achievements</h3>
          </div>
          <div className="space-y-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.name}
                className="bg-gradient-to-r from-sky-50 to-white border border-sky-100 rounded-xl p-4 flex items-center gap-3"
              >
                <span className="text-3xl">{achievement.icon}</span>
                <div>
                  <h4 className="text-gray-900">{achievement.name}</h4>
                  <p className="text-sm text-gray-500">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Favorites */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5 text-gray-900" />
            <h3 className="text-lg text-gray-900">Favorites</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🎨</div>
              <p className="text-sm text-gray-700">Design Tips</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">💻</div>
              <p className="text-sm text-gray-700">Code Review</p>
            </div>
          </div>
        </div>

        {/* Posts */}
        <div>
          <h3 className="text-lg text-gray-900 mb-3">My Posts</h3>
          <div className="space-y-3">
            {posts.map((post, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-xl p-4 hover:border-sky-500 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-gray-900 flex-1">{post.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    post.type === 'proof' 
                      ? 'bg-purple-50 text-purple-600' 
                      : 'bg-green-50 text-green-600'
                  }`}>
                    {post.type === 'proof' ? 'Proof' : 'Share'}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <span>❤️</span>
                  <span>{post.likes} likes</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
