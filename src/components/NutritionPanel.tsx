import { Apple, TrendingUp } from 'lucide-react';
import type { NutritionPlan, MealLog } from '../types';

interface NutritionPanelProps {
  plan: NutritionPlan;
  todaysMeals: MealLog[];
  darkMode: boolean;
}

export default function NutritionPanel({ plan, todaysMeals, darkMode }: NutritionPanelProps) {
  const consumed = todaysMeals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.total_calories,
      protein: acc.protein + meal.total_protein_g,
      carbs: acc.carbs + meal.total_carbs_g,
      fat: acc.fat + meal.total_fat_g
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const percentages = {
    calories: Math.round((consumed.calories / plan.daily_calories) * 100),
    protein: Math.round((consumed.protein / plan.protein_g) * 100),
    carbs: Math.round((consumed.carbs / plan.carbs_g) * 100),
    fat: Math.round((consumed.fat / plan.fat_g) * 100)
  };

  const MacroBar = ({ label, current, target, percentage, color }: any) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
          {label}
        </span>
        <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {current}g / {target}g
        </span>
      </div>
      <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
        <div
          className={`h-full ${color} transition-all duration-500`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className={`rounded-xl p-6 ${
      darkMode
        ? 'bg-slate-800/50 border border-slate-700'
        : 'bg-white border border-slate-200'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${darkMode ? 'bg-orange-500/20' : 'bg-orange-500/10'}`}>
            <Apple className={`w-5 h-5 ${darkMode ? 'text-orange-400' : 'text-orange-600'}`} />
          </div>
          <div>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Nutrition Today
            </h3>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {todaysMeals.length} meals logged
            </p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline justify-between mb-2">
          <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Calories
          </span>
          <div className="text-right">
            <span className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {consumed.calories}
            </span>
            <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {' '}/ {plan.daily_calories}
            </span>
          </div>
        </div>
        <div className={`h-3 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all duration-500"
            style={{ width: `${Math.min(percentages.calories, 100)}%` }}
          />
        </div>
        <div className="flex items-center gap-1 mt-1">
          <TrendingUp className="w-3 h-3 text-emerald-500" />
          <span className="text-xs text-emerald-500 font-medium">
            {percentages.calories}% of daily goal
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <MacroBar
          label="Protein"
          current={consumed.protein}
          target={plan.protein_g}
          percentage={percentages.protein}
          color="bg-blue-500"
        />
        <MacroBar
          label="Carbs"
          current={consumed.carbs}
          target={plan.carbs_g}
          percentage={percentages.carbs}
          color="bg-orange-500"
        />
        <MacroBar
          label="Fats"
          current={consumed.fat}
          target={plan.fat_g}
          percentage={percentages.fat}
          color="bg-pink-500"
        />
      </div>

      <button className={`w-full mt-6 py-3 rounded-lg font-medium transition-all ${
        darkMode
          ? 'bg-slate-700 hover:bg-slate-600 text-white'
          : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
      }`}>
        Log New Meal
      </button>
    </div>
  );
}
