import { Users, Flame, Trophy } from 'lucide-react';
import type { Friend } from '../types';

interface FriendsPanelProps {
  friends: Friend[];
  darkMode: boolean;
}

export default function FriendsPanel({ friends, darkMode }: FriendsPanelProps) {
  return (
    <div className={`rounded-xl p-6 ${
      darkMode
        ? 'bg-slate-800/50 border border-slate-700'
        : 'bg-white border border-slate-200'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-500/20' : 'bg-blue-500/10'}`}>
            <Users className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Friends Activity
            </h3>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {friends.length} connected
            </p>
          </div>
        </div>
        <button className={`text-sm font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline`}>
          See All
        </button>
      </div>

      <div className="space-y-3">
        {friends.map((friend) => (
          <div
            key={friend.id}
            className={`p-4 rounded-lg transition-all hover:scale-102 ${
              darkMode
                ? 'bg-slate-700/50 hover:bg-slate-700'
                : 'bg-slate-50 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-3">
              {friend.avatar_url ? (
                <img
                  src={friend.avatar_url}
                  alt={friend.username}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500/50"
                />
              ) : (
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  darkMode ? 'bg-slate-600' : 'bg-slate-200'
                }`}>
                  <Users className="w-6 h-6" />
                </div>
              )}
              <div className="flex-1">
                <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {friend.full_name}
                </p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  @{friend.username}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-600">
              <div className="flex items-center gap-1">
                <Trophy className="w-4 h-4 text-orange-500" />
                <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {friend.total_workouts}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Flame className="w-4 h-4 text-red-500" />
                <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {friend.current_streak} day streak
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className={`w-full mt-4 py-3 rounded-lg font-medium transition-all ${
        darkMode
          ? 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400'
          : 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-600'
      }`}>
        Add Friends
      </button>
    </div>
  );
}
