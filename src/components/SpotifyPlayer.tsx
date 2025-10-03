import { useState } from 'react';
import { Music, Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

interface SpotifyPlayerProps {
  darkMode: boolean;
}

export default function SpotifyPlayer({ darkMode }: SpotifyPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack] = useState({
    name: 'Stronger',
    artist: 'Kanye West',
    playlist: 'Workout Hits 2024'
  });

  return (
    <div className={`rounded-xl p-4 transition-all ${
      darkMode
        ? 'bg-slate-800/50 border border-slate-700'
        : 'bg-white border border-slate-200'
    }`}>
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-lg flex-shrink-0 ${
          darkMode ? 'bg-emerald-500/20' : 'bg-emerald-500/10'
        }`}>
          <Music className={`w-6 h-6 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className={`font-semibold truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {currentTrack.name}
            </p>
            <span className="px-2 py-0.5 text-xs font-medium bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full">
              Spotify
            </span>
          </div>
          <p className={`text-sm truncate ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            {currentTrack.artist} • {currentTrack.playlist}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button className={`p-2 rounded-lg transition-all ${
            darkMode
              ? 'hover:bg-slate-700 text-slate-400'
              : 'hover:bg-slate-100 text-slate-600'
          }`}>
            <SkipBack className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-3 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-white" />
            )}
          </button>

          <button className={`p-2 rounded-lg transition-all ${
            darkMode
              ? 'hover:bg-slate-700 text-slate-400'
              : 'hover:bg-slate-100 text-slate-600'
          }`}>
            <SkipForward className="w-5 h-5" />
          </button>

          <button className={`p-2 rounded-lg transition-all ${
            darkMode
              ? 'hover:bg-slate-700 text-slate-400'
              : 'hover:bg-slate-100 text-slate-600'
          }`}>
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="mt-3">
        <div className={`h-1 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
          <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 w-1/3 transition-all" />
        </div>
      </div>
    </div>
  );
}
