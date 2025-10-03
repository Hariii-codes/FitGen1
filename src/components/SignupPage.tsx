// src/components/SignupPage.tsx

import { useState } from 'react';
import { Dumbbell, UserPlus } from 'lucide-react';
import type { FitnessGoal, Challenge, MealLog } from '../types';
import { 
  ZERO_USER_STATS, 
  ZERO_NUTRITION_PLAN, 
  ZERO_MEAL_LOGS,
  initialWorkoutPlan, 
  populatedChallenges 
} from '../data/mockData';

interface SignupPageProps {
  darkMode: boolean;
  onSwitchToLogin: () => void;
}

// Helper to generate a unique, goal-based profile for a new user
const generateInitialProfile = (goal: FitnessGoal): { stats: any, plan: any, workout: any, challenges: Challenge[], meals: MealLog[] } => {
    
    // 1. Zero out User Stats (using imported zero state as base)
    let stats = { ...ZERO_USER_STATS };
    
    // 2. Zero out Challenges (Use structure from populatedChallenges but reset progress)
    const initialChallenges: Challenge[] = populatedChallenges.map(challenge => ({
        ...challenge,
        participants: 1, 
        current_progress: 0, 
    }));
    
    // 3. Zero out Meals
    const initialMeals: MealLog[] = ZERO_MEAL_LOGS;

    let plan = { ...ZERO_NUTRITION_PLAN }; 
    let workout = { ...initialWorkoutPlan };

    switch (goal) {
        case 'muscle_gain':
            workout.name = "Hypertrophy Blitz";
            workout.description = "AI-generated high-volume program to maximize muscle growth.";
            plan.daily_calories = 3000;
            plan.protein_g = 200;
            break;
        case 'weight_loss':
            workout.name = "High-Intensity Fat Burn";
            workout.description = "Calorie-blasting HIIT and cardio routine for weight management.";
            plan.daily_calories = 1800;
            plan.fat_g = 50;
            break;
        case 'endurance':
            workout.name = "Long-Run Stamina Builder";
            workout.description = "Routine focused on building cardiovascular and muscle endurance.";
            plan.carbs_g = 350;
            break;
        default: 
            // Default General Fitness Plan is already set by ZERO_NUTRITION_PLAN
            break;
    }

    return { stats, plan, workout, challenges: initialChallenges, meals: initialMeals };
};


export default function SignupPage({ darkMode, onSwitchToLogin }: SignupPageProps) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [goal, setGoal] = useState<FitnessGoal>('general_fitness');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const goals: { label: string; value: FitnessGoal }[] = [
        { label: 'Weight Loss', value: 'weight_loss' },
        { label: 'Muscle Gain', value: 'muscle_gain' },
        { label: 'Endurance', value: 'endurance' },
        { label: 'Flexibility', value: 'flexibility' },
        { label: 'General Fitness', value: 'general_fitness' },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (password.length < 8) {
        setError('Password must be at least 8 characters long.');
        return;
        }
        
        if (localStorage.getItem(email.toLowerCase())) {
            setError('An account with this email already exists. Please log in.');
            return;
        }

        // --- SAVE USER DATA TO LOCAL STORAGE ---
        const newUserId = `user_${Date.now()}`;
        
        localStorage.setItem(email.toLowerCase(), JSON.stringify({
            id: newUserId,
            full_name: fullName,
            username: fullName.split(' ')[0].toLowerCase() + newUserId.slice(-4),
            email: email.toLowerCase(),
            password: password, 
            goal: goal,
            avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=random&color=fff&size=200`,
        }));

        const initialProfileData = generateInitialProfile(goal);
        localStorage.setItem(`${newUserId}_stats`, JSON.stringify(initialProfileData.stats));
        localStorage.setItem(`${newUserId}_plan`, JSON.stringify(initialProfileData.plan));
        localStorage.setItem(`${newUserId}_workout`, JSON.stringify(initialProfileData.workout));
        localStorage.setItem(`${newUserId}_challenges`, JSON.stringify(initialProfileData.challenges));
        localStorage.setItem(`${newUserId}_meals`, JSON.stringify(initialProfileData.meals)); 
        // ---------------------------------------

        setSuccess(`Account created for ${fullName}! Your goal is ${goals.find(g => g.value === goal)?.label}. Redirecting to login...`);

        setTimeout(() => {
        onSwitchToLogin();
        }, 1500);
    };

    return (
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
      darkMode
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white'
        : 'bg-gradient-to-br from-slate-50 via-white to-slate-50 text-slate-900'
    }`}>
      <div className={`w-full max-w-lg p-8 rounded-2xl shadow-2xl animate-fade-in ${
        darkMode
          ? 'bg-slate-800/80 border border-slate-700 backdrop-blur-glass'
          : 'bg-white/80 border border-slate-200 backdrop-blur-glass'
      }`}>
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-500">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mt-4">
            Join <span className="gradient-text">FitGen</span>
          </h1>
          <p className={`text-sm mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Start your AI-powered fitness journey today.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fullName" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Full Name</label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Alex Johnson"
              required
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 transition-all ${
                darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:ring-emerald-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-emerald-500'
              } outline-none`}
            />
          </div>
          
          <div>
            <label htmlFor="email" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 transition-all ${
                darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:ring-emerald-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-emerald-500'
              } outline-none`}
            />
          </div>

          <div>
            <label htmlFor="password" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Password (min 8 chars)</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 transition-all ${
                darkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:ring-emerald-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-emerald-500'
              } outline-none`}
            />
          </div>

          <div>
            <label htmlFor="goal" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Primary Fitness Goal</label>
            <select
              id="goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value as FitnessGoal)}
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 transition-all appearance-none ${
                darkMode ? 'bg-slate-700 border-slate-600 text-white focus:ring-emerald-500' : 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-emerald-500'
              } outline-none`}
            >
              {goals.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="text-sm font-medium text-red-400 bg-red-500/10 p-3 rounded-lg">
              {error}
            </div>
          )}
          {success && (
            <div className="text-sm font-medium text-emerald-400 bg-emerald-500/10 p-3 rounded-lg">
              {success}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-semibold rounded-lg transition-all transform hover:scale-[1.01]"
          >
            <UserPlus className="w-5 h-5" />
            Create Account
          </button>
        </form>

        <p className={`text-center text-sm mt-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className={`font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline`}
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}