import { useState, useEffect } from 'react';
import { X, Play, Pause, SkipForward, Video, Activity, Zap, Clock } from 'lucide-react';
import type { Exercise } from '../types';

interface WorkoutSessionProps {
  exercises: Exercise[];
  darkMode: boolean;
  onClose: () => void;
}

export default function WorkoutSession({ exercises, darkMode, onClose }: WorkoutSessionProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [sets, setSets] = useState(0);
  const [reps, setReps] = useState(0);
  const [formAccuracy, setFormAccuracy] = useState(0);

  const currentExercise = exercises[currentExerciseIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
        setFormAccuracy(Math.min(95, 70 + Math.random() * 25));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNext = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex((prev) => prev + 1);
      setTimer(0);
      setIsPlaying(false);
      setSets(0);
      setReps(0);
    }
  };

  const handleComplete = () => {
    setSets((prev) => prev + 1);
    setReps((prev) => prev + 12);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className={`w-full max-w-6xl h-[90vh] m-4 rounded-2xl overflow-hidden flex flex-col ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="bg-gradient-to-r from-emerald-500 to-blue-500 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Workout Session</h2>
            <p className="text-white/80 text-sm">
              Exercise {currentExerciseIndex + 1} of {exercises.length}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 p-6 flex flex-col">
            <div className={`flex-1 rounded-xl flex items-center justify-center relative overflow-hidden ${
              darkMode ? 'bg-slate-800' : 'bg-slate-100'
            }`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <Video className="w-24 h-24 text-slate-400" />
                <div className="absolute inset-0 border-4 border-dashed border-emerald-500/30 rounded-xl animate-pulse" />
              </div>

              {isPlaying && (
                <>
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-4 py-2 bg-red-500/90 text-white rounded-full font-medium">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    LIVE
                  </div>

                  <div className="absolute top-4 right-4 px-4 py-2 bg-emerald-500/90 text-white rounded-lg font-bold">
                    Form: {Math.round(formAccuracy)}%
                  </div>

                  <div className={`absolute bottom-4 left-4 right-4 p-4 rounded-lg ${
                    darkMode ? 'bg-slate-900/90' : 'bg-white/90'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="w-5 h-5 text-emerald-500" />
                        <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          Tracking your movement...
                        </span>
                      </div>
                      <div className={`h-2 w-32 rounded-full overflow-hidden ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                        <div
                          className="h-full bg-emerald-500 transition-all"
                          style={{ width: `${formAccuracy}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}

              {!isPlaying && (
                <div className="relative z-10 text-center">
                  <p className={`text-lg mb-4 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Camera feed with real-time pose detection
                  </p>
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-bold rounded-lg hover:scale-105 transition-all flex items-center gap-2 mx-auto"
                  >
                    <Play className="w-6 h-6" />
                    Start Tracking
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`p-4 rounded-full transition-all ${
                  darkMode
                    ? 'bg-slate-800 hover:bg-slate-700'
                    : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-emerald-500" />
                ) : (
                  <Play className="w-6 h-6 text-emerald-500" />
                )}
              </button>

              <button
                onClick={handleComplete}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-bold rounded-lg hover:scale-105 transition-all"
              >
                Complete Set
              </button>

              <button
                onClick={handleNext}
                disabled={currentExerciseIndex >= exercises.length - 1}
                className={`p-4 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  darkMode
                    ? 'bg-slate-800 hover:bg-slate-700'
                    : 'bg-slate-200 hover:bg-slate-300'
                }`}
              >
                <SkipForward className="w-6 h-6 text-emerald-500" />
              </button>
            </div>
          </div>

          <div className={`w-96 p-6 border-l overflow-y-auto ${
            darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'
          }`}>
            <div className="space-y-6">
              <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {currentExercise.name}
                </h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {currentExercise.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-lg text-center ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                  <Clock className="w-6 h-6 mx-auto mb-2 text-blue-500" />
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {formatTime(timer)}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Time</p>
                </div>
                <div className={`p-4 rounded-lg text-center ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                  <Zap className="w-6 h-6 mx-auto mb-2 text-orange-500" />
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {Math.round(timer * currentExercise.calories_per_minute / 60)}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Calories</p>
                </div>
                <div className={`p-4 rounded-lg text-center ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {sets}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Sets</p>
                </div>
                <div className={`p-4 rounded-lg text-center ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {reps}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Reps</p>
                </div>
              </div>

              <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                <h4 className={`font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Instructions
                </h4>
                <ol className="space-y-2">
                  {currentExercise.instructions.map((instruction, index) => (
                    <li
                      key={index}
                      className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}
                    >
                      {index + 1}. {instruction}
                    </li>
                  ))}
                </ol>
              </div>

              <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                <h4 className={`font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Muscle Groups
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentExercise.muscle_groups.map((muscle) => (
                    <span
                      key={muscle}
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        darkMode
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-emerald-500/10 text-emerald-600'
                      }`}
                    >
                      {muscle}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                <h4 className={`font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Progress
                </h4>
                <div className="space-y-2">
                  {exercises.map((exercise, index) => (
                    <div
                      key={exercise.id}
                      className={`flex items-center gap-2 text-sm ${
                        index === currentExerciseIndex
                          ? 'font-bold text-emerald-500'
                          : index < currentExerciseIndex
                          ? darkMode ? 'text-slate-400' : 'text-slate-600'
                          : darkMode ? 'text-slate-500' : 'text-slate-500'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full ${
                        index === currentExerciseIndex
                          ? 'bg-emerald-500'
                          : index < currentExerciseIndex
                          ? 'bg-blue-500'
                          : darkMode ? 'bg-slate-700' : 'bg-slate-300'
                      }`} />
                      {exercise.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
