import { Target, Users, Calendar, TrendingUp } from 'lucide-react';
import type { Challenge } from '../types';

interface ChallengesPanelProps {
  challenges: Challenge[];
  darkMode: boolean;
}

export default function ChallengesPanel({ challenges, darkMode }: ChallengesPanelProps) {
  const getProgressPercentage = (challenge: Challenge) => {
    if (!challenge.current_progress) return 0;
    return Math.round((challenge.current_progress / challenge.target_value) * 100);
  };

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const today = new Date();
    const diff = end.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className={`rounded-xl p-6 ${
      darkMode
        ? 'bg-slate-800/50 border border-slate-700'
        : 'bg-white border border-slate-200'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${darkMode ? 'bg-pink-500/20' : 'bg-pink-500/10'}`}>
            <Target className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Active Challenges
            </h3>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {challenges.length} joined
            </p>
          </div>
        </div>
        <button className={`text-sm font-medium ${darkMode ? 'text-pink-400' : 'text-pink-600'} hover:underline`}>
          Browse
        </button>
      </div>

      <div className="space-y-4">
        {challenges.map((challenge) => {
          const progress = getProgressPercentage(challenge);
          const daysLeft = getDaysRemaining(challenge.end_date);

          return (
            <div
              key={challenge.id}
              className={`p-4 rounded-lg transition-all ${
                darkMode
                  ? 'bg-slate-700/50 hover:bg-slate-700'
                  : 'bg-slate-50 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {challenge.name}
                  </h4>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {challenge.description}
                  </p>
                </div>
                {challenge.is_public && (
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    darkMode
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-emerald-500/10 text-emerald-600'
                  }`}>
                    Public
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>
                    Progress
                  </span>
                  <span className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {challenge.current_progress || 0} / {challenge.target_value}
                  </span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-600' : 'bg-slate-200'}`}>
                  <div
                    className="h-full bg-gradient-to-r from-pink-500 to-orange-500 transition-all duration-500"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-600">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {challenge.participants} joined
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {daysLeft} days left
                  </span>
                </div>
                {progress > 0 && (
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs text-emerald-500 font-medium">
                      {progress}%
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button className={`w-full mt-4 py-3 rounded-lg font-medium transition-all ${
        darkMode
          ? 'bg-pink-500/20 hover:bg-pink-500/30 text-pink-400'
          : 'bg-pink-500/10 hover:bg-pink-500/20 text-pink-600'
      }`}>
        Create Challenge
      </button>
    </div>
  );
}
