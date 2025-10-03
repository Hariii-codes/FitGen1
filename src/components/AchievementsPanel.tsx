import { Trophy, Award, Flame, Zap, Users } from 'lucide-react';
import type { Achievement } from '../types';

interface AchievementsPanelProps {
  achievements: Achievement[];
  darkMode: boolean;
}

export default function AchievementsPanel({ achievements, darkMode }: AchievementsPanelProps) {
  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      trophy: Trophy,
      flame: Flame,
      zap: Zap,
      users: Users,
      award: Award
    };
    return icons[iconName] || Trophy;
  };

  const earned = achievements.filter((a) => a.earned);
  const locked = achievements.filter((a) => !a.earned);

  return (
    <div className={`rounded-xl p-6 ${
      darkMode
        ? 'bg-slate-800/50 border border-slate-700'
        : 'bg-white border border-slate-200'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${darkMode ? 'bg-orange-500/20' : 'bg-orange-500/10'}`}>
            <Award className={`w-5 h-5 ${darkMode ? 'text-orange-400' : 'text-orange-600'}`} />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Achievements
            </h3>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {earned.length} of {achievements.length} unlocked
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {earned.slice(0, 3).map((achievement) => {
          const Icon = getIcon(achievement.badge_icon);
          return (
            <div
              key={achievement.id}
              className={`p-4 rounded-lg transition-all ${
                darkMode
                  ? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 border border-orange-500/30'
                  : 'bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  darkMode ? 'bg-orange-500/30' : 'bg-orange-500/20'
                }`}>
                  <Icon className="w-5 h-5 text-orange-500" />
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {achievement.name}
                  </h4>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {achievement.description}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs font-medium ${darkMode ? 'text-orange-400' : 'text-orange-600'}`}>
                      +{achievement.points} pts
                    </span>
                    <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                      •
                    </span>
                    <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      Earned {new Date(achievement.earned_at!).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {locked.slice(0, 2).map((achievement) => {
          const Icon = getIcon(achievement.badge_icon);
          return (
            <div
              key={achievement.id}
              className={`p-4 rounded-lg transition-all opacity-60 ${
                darkMode
                  ? 'bg-slate-700/50 border border-slate-600'
                  : 'bg-slate-50 border border-slate-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  darkMode ? 'bg-slate-600' : 'bg-slate-200'
                }`}>
                  <Icon className="w-5 h-5 text-slate-400" />
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {achievement.name}
                  </h4>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                    {achievement.description}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      +{achievement.points} pts
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button className={`w-full mt-4 py-3 rounded-lg font-medium transition-all ${
        darkMode
          ? 'bg-slate-700 hover:bg-slate-600 text-white'
          : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
      }`}>
        View All Achievements
      </button>
    </div>
  );
}
