import { Search, Users } from 'lucide-react';
import { BottomNav } from '@/app/components/BottomNav';

const mockRooms = [
  {
    id: 1,
    name: 'React Developers',
    skills: ['React', 'TypeScript', 'Next.js'],
    members: 234,
    description: 'A community for React developers to share knowledge and collaborate'
  },
  {
    id: 2,
    name: 'UI/UX Designers',
    skills: ['Figma', 'UI/UX', 'Design Systems'],
    members: 189,
    description: 'Design enthusiasts sharing tips, critiques, and resources'
  },
  {
    id: 3,
    name: 'Web3 Builders',
    skills: ['Blockchain', 'Solidity', 'Web3'],
    members: 156,
    description: 'Building the decentralized future together'
  },
  {
    id: 4,
    name: 'Mobile Dev Community',
    skills: ['React Native', 'Flutter', 'iOS'],
    members: 298,
    description: 'Mobile app development discussions and help'
  },
  {
    id: 5,
    name: 'Data Science Hub',
    skills: ['Python', 'ML', 'Data Analysis'],
    members: 267,
    description: 'Exploring data science and machine learning'
  },
  {
    id: 6,
    name: 'Content Creators',
    skills: ['Writing', 'Video', 'Marketing'],
    members: 145,
    description: 'Creating engaging content across platforms'
  }
];

export function SkillRoomPage() {
  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-100 z-40 px-4 py-4">
        <h1 className="text-xl text-gray-900 mb-4">Skill Rooms</h1>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search rooms..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-0 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="px-4 py-6 space-y-4">
        {mockRooms.map((room) => (
          <div
            key={room.id}
            className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-sky-500 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg text-gray-900">{room.name}</h3>
                  <p className="text-sm text-gray-500">{room.members} members</p>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-4 text-sm">{room.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {room.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            <button className="w-full bg-sky-500 text-white py-3 rounded-xl hover:bg-sky-600 transition-colors">
              Request to Join
            </button>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
