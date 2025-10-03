import { useState } from 'react';
import { Activity, Flame, Clock, TrendingUp, Award } from 'lucide-react';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import WorkoutCard from './components/WorkoutCard';
import NutritionPanel from './components/NutritionPanel';
import FriendsPanel from './components/FriendsPanel';
import ChallengesPanel from './components/ChallengesPanel';
import AchievementsPanel from './components/AchievementsPanel';
import WorkoutSession from './components/WorkoutSession';
import SpotifyPlayer from './components/SpotifyPlayer';
import Chatbot from './components/Chatbot';
import {
  currentUser,
  workoutPlan,
  userStats,
  nutritionPlan,
  todaysMeals,
  friends,
  challenges,
  achievements
} from './data/mockData';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showWorkoutSession, setShowWorkoutSession] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950'
        : 'bg-gradient-to-br from-slate-50 via-white to-slate-50'
    }`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} currentUser={currentUser} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="mb-8 animate-fade-in">
          <h2 className={`text-4xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Welcome back, {currentUser.full_name}
          </h2>
          <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Ready to crush your fitness goals today?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Activity}
            label="Total Workouts"
            value={userStats.total_workouts}
            subtext="All time"
            trend="up"
            darkMode={darkMode}
            color="emerald"
          />
          <StatCard
            icon={Flame}
            label="Calories Burned"
            value={userStats.total_calories_burned.toLocaleString()}
            subtext="Lifetime"
            trend="up"
            darkMode={darkMode}
            color="orange"
          />
          <StatCard
            icon={Clock}
            label="Minutes Exercised"
            value={userStats.total_minutes_exercised.toLocaleString()}
            subtext={`${Math.round(userStats.total_minutes_exercised / 60)} hours total`}
            darkMode={darkMode}
            color="blue"
          />
          <StatCard
            icon={TrendingUp}
            label="Current Streak"
            value={`${userStats.current_streak} days`}
            subtext={`Best: ${userStats.longest_streak} days`}
            trend="up"
            darkMode={darkMode}
            color="pink"
          />
        </div>

        <div className="mb-8">
          <SpotifyPlayer darkMode={darkMode} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Your Workout Plan
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    AI-generated for optimal results
                  </p>
                </div>
              </div>
              <WorkoutCard
                workout={workoutPlan}
                darkMode={darkMode}
                onStart={() => setShowWorkoutSession(true)}
              />
            </div>

            <div>
              <div className="mb-6">
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Challenges & Community
                </h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Compete and connect with others
                </p>
              </div>
              <ChallengesPanel challenges={challenges} darkMode={darkMode} />
            </div>
          </div>

          <div className="space-y-8">
            <NutritionPanel
              plan={nutritionPlan}
              todaysMeals={todaysMeals}
              darkMode={darkMode}
            />

            <FriendsPanel friends={friends} darkMode={darkMode} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className={`rounded-xl p-6 ${
              darkMode
                ? 'bg-slate-800/50 border border-slate-700'
                : 'bg-white border border-slate-200'
            }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2 rounded-lg ${darkMode ? 'bg-emerald-500/20' : 'bg-emerald-500/10'}`}>
                  <Award className={`w-5 h-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Your Progress
                  </h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    Level {userStats.level} • {userStats.total_points} points
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Level Progress
                    </span>
                    <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      Level {userStats.level} → {userStats.level + 1}
                    </span>
                  </div>
                  <div className={`h-3 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                    <div className="h-full bg-gradient-to-r from-emerald-500 via-blue-500 to-pink-500 w-3/4 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {userStats.total_points % 100} / 100 points to next level
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center">
                    <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {Math.round((userStats.total_workouts / 100) * 100)}%
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      To Century Club
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {userStats.current_streak}
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      Day Streak
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {achievements.filter((a) => a.earned).length}
                    </div>
                    <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      Badges Earned
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <AchievementsPanel achievements={achievements} darkMode={darkMode} />
          </div>
        </div>
      </main>

      {showWorkoutSession && (
        <WorkoutSession
          exercises={workoutPlan.exercises}
          darkMode={darkMode}
          onClose={() => setShowWorkoutSession(false)}
        />
      )}

      <Chatbot darkMode={darkMode} />

      <div className="fixed bottom-4 left-4 z-40">
        <div className={`px-4 py-2 rounded-full backdrop-blur-lg border ${
          darkMode
            ? 'bg-slate-900/90 border-slate-700 text-slate-300'
            : 'bg-white/90 border-slate-200 text-slate-700'
        }`}>
          <p className="text-xs font-medium">
            🎯 Daily Goal: {Math.round((todaysMeals.reduce((acc, meal) => acc + meal.total_calories, 0) / nutritionPlan.daily_calories) * 100)}% complete
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
