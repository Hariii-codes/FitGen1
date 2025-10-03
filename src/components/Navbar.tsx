// src/components/Navbar.tsx

import { Dumbbell, User, Moon, Sun, LogOut } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  currentUser: { username: string; avatar_url?: string };
  onLogout: () => void; // <--- NEW PROP
}

export default function Navbar({ darkMode, toggleDarkMode, currentUser, onLogout }: NavbarProps) {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-lg ${
      darkMode
        ? 'bg-slate-900/90 border-slate-800'
        : 'bg-white/90 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${darkMode ? 'bg-emerald-500/20' : 'bg-emerald-500/10'}`}>
              <Dumbbell className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                FitGen
              </h1>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Next-Gen Fitness
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all ${
                darkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-yellow-400'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            {/* LOGOUT BUTTON --- NEW --- */}
            <button
              onClick={onLogout}
              title="Logout"
              className={`p-2 rounded-lg transition-all ${
                darkMode
                  ? 'bg-slate-800 hover:bg-red-700 text-red-400'
                  : 'bg-slate-100 hover:bg-red-200 text-red-600'
              }`}
            >
              <LogOut className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              {currentUser.avatar_url ? (
                <img
                  src={currentUser.avatar_url}
                  alt={currentUser.username}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/50"
                />
              ) : (
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  darkMode ? 'bg-slate-800' : 'bg-slate-200'
                }`}>
                  <User className="w-5 h-5" />
                </div>
              )}
              <div className="hidden sm:block">
                <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {currentUser.username}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}