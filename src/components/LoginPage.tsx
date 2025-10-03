import { useState } from 'react';
import { Dumbbell, LogIn } from 'lucide-react';

interface UserLoginData { 
    id: string; 
    username: string; 
    full_name: string; 
    avatar_url: string; 
    goal: string;
}

interface LoginPageProps {
  onLoginSuccess: (userData: UserLoginData) => void;
  onSwitchToSignup: () => void;
  darkMode: boolean;
}

export default function LoginPage({ darkMode, onLoginSuccess, onSwitchToSignup }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const submittedEmail = email.toLowerCase();

    // --- Authentication Logic (Checking LocalStorage first) ---
    const storedUserJson = localStorage.getItem(submittedEmail);
    let userData: UserLoginData | null = null;
    
    if (storedUserJson) {
        // Registered User Found in Local Storage
        const storedUser = JSON.parse(storedUserJson);
        if (storedUser.password === password) {
            userData = {
                id: storedUser.id,
                username: storedUser.username,
                full_name: storedUser.full_name,
                avatar_url: storedUser.avatar_url,
                goal: storedUser.goal,
            };
        }
    } else if (submittedEmail === 'alex@fitgen.com' && password === 'password123') {
        // Fallback to original Mock User
        userData = {
            id: '1',
            username: 'fitwarrior',
            full_name: 'Alex Johnson',
            avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
            goal: 'muscle_gain', // Default mock goal
        };
    }

    if (userData) {
      onLoginSuccess(userData);
    } else {
      setError('Invalid credentials or user not found. Try signing up!');
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
      darkMode
        ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white'
        : 'bg-gradient-to-br from-slate-50 via-white to-slate-50 text-slate-900'
    }`}>
      <div className={`w-full max-w-md p-8 rounded-2xl shadow-2xl animate-fade-in ${
        darkMode
          ? 'bg-slate-800/80 border border-slate-700 backdrop-blur-glass'
          : 'bg-white/80 border border-slate-200 backdrop-blur-glass'
      }`}>
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500">
            <Dumbbell className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mt-4">
            Welcome to <span className="gradient-text">FitGen</span>
          </h1>
          <p className={`text-sm mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Your AI-Powered Fitness Revolution
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@fitgen.com or your registered email"
              required
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 transition-all ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:ring-emerald-500 focus:border-emerald-500'
                  : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-emerald-500 focus:border-emerald-500'
              } outline-none`}
            />
          </div>

          <div>
            <label htmlFor="password" className={`block text-sm font-medium mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password123 or your password"
              required
              className={`w-full px-4 py-3 rounded-lg border focus:ring-2 transition-all ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500 focus:ring-emerald-500 focus:border-emerald-500'
                  : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:ring-emerald-500 focus:border-emerald-500'
              } outline-none`}
            />
          </div>

          {error && (
            <div className="text-sm font-medium text-red-400 bg-red-500/10 p-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all transform hover:scale-[1.01]"
          >
            <LogIn className="w-5 h-5" />
            Sign In
          </button>
        </form>

        <p className={`text-center text-sm mt-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Don't have an account?{' '}
          <button
            onClick={onSwitchToSignup}
            className={`font-medium ${darkMode ? 'text-blue-400' : 'text-blue-600'} hover:underline`}
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
}