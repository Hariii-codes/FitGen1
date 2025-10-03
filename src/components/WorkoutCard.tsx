import { Play, Clock, Flame, TrendingUp } from 'lucide-react';
import type { WorkoutPlan } from '../types';

interface WorkoutCardProps {
  workout: WorkoutPlan;
  darkMode: boolean;
  onStart: () => void;
}

export default function WorkoutCard({ workout, darkMode, onStart }: WorkoutCardProps) {
  return (
    <div className={`rounded-xl p-6 transition-all hover:shadow-lg ${
      darkMode
        ? 'bg-slate-800/50 border border-slate-700'
        : 'bg-white border border-slate-200'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {workout.name}
            </h3>
            {workout.ai_generated && (
              <span className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-full">
                AI
              </span>
            )}
          </div>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            {workout.description}
          </p>
        </div>
        <button
          onClick={onStart}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105"
        >
          <Play className="w-5 h-5" />
          Start
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className={`flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          <Clock className="w-4 h-4" />
          <span className="text-sm">{workout.duration_weeks}w</span>
        </div>
        <div className={`flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          <Flame className="w-4 h-4" />
          <span className="text-sm">{workout.exercises.length} exercises</span>
        </div>
        <div className={`flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm capitalize">{workout.difficulty}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700">
        <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Today's Exercises:
        </p>
        <div className="flex flex-wrap gap-2">
          {workout.exercises.slice(0, 4).map((exercise) => (
            <span
              key={exercise.id}
              className={`px-3 py-1 text-xs font-medium rounded-full ${
                darkMode
                  ? 'bg-slate-700 text-slate-300'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              {exercise.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
