import { Search, Send } from 'lucide-react';
import { BottomNav } from '@/app/components/BottomNav';
import { useState } from 'react';

const mockChats = [
  { id: 1, name: 'Alex Kumar', lastMessage: 'Thanks for the design tips!', time: '2m', unread: 2, type: 'dm' },
  { id: 2, name: 'React Developers Room', lastMessage: 'Check out this new library', time: '15m', unread: 0, type: 'room' },
  { id: 3, name: 'Emma Wilson', lastMessage: 'When can we collaborate?', time: '1h', unread: 1, type: 'dm' },
  { id: 4, name: 'UI/UX Design Room', lastMessage: 'New design challenge posted', time: '2h', unread: 5, type: 'room' },
  { id: 5, name: 'David Lee', lastMessage: 'Great tutorial!', time: '3h', unread: 0, type: 'dm' }
];

export function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {!selectedChat ? (
        <>
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 z-40 px-4 py-4">
            <h1 className="text-xl text-gray-900 mb-4">Messages</h1>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-0 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="divide-y divide-gray-100">
            {mockChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className="w-full px-4 py-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-14 h-14 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-sky-600 text-lg">
                    {chat.type === 'room' ? '👥' : chat.name[0]}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-gray-900 truncate">{chat.name}</h3>
                    <span className="text-xs text-gray-500 flex-shrink-0">{chat.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                      <span className="bg-sky-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 ml-2">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Chat Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 z-40 px-4 py-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedChat(null)}
                className="text-sky-500"
              >
                ← Back
              </button>
              <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                <span className="text-sky-600">AK</span>
              </div>
              <div>
                <h2 className="text-gray-900">Alex Kumar</h2>
                <p className="text-sm text-gray-500">Active now</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 px-4 py-6 space-y-4">
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[75%]">
                <p className="text-gray-900">Hey! I saw your design work, it's amazing!</p>
              </div>
            </div>
            
            <div className="flex justify-end">
              <div className="bg-sky-500 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[75%]">
                <p>Thank you! Would love to hear your feedback.</p>
              </div>
            </div>

            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[75%]">
                <p className="text-gray-900">Thanks for the design tips!</p>
              </div>
            </div>
          </div>

          {/* Input */}
          <div className="sticky bottom-16 bg-white border-t border-gray-100 px-4 py-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border-0 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                onClick={handleSend}
                className="p-3 bg-sky-500 text-white rounded-xl hover:bg-sky-600"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}

      <BottomNav />
    </div>
  );
}
