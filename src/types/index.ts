export type FitnessGoal = 'weight_loss' | 'muscle_gain' | 'flexibility' | 'endurance' | 'general_fitness';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type ExerciseCategory = 'strength' | 'cardio' | 'flexibility' | 'balance';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type ChallengeType = 'workout_count' | 'calories' | 'duration' | 'streak';

export interface User {
  id: string;
  username: string;
  full_name: string;
  avatar_url?: string;
  fitness_goal: FitnessGoal;
  experience_level: ExperienceLevel;
  height_cm?: number;
  weight_kg?: number;
  target_weight_kg?: number;
  age?: number;
  gender?: string;
  dietary_restrictions: string[];
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  category: ExerciseCategory;
  muscle_groups: string[];
  equipment_needed: string[];
  difficulty: ExperienceLevel;
  video_url?: string;
  instructions: string[];
  calories_per_minute: number;
}

export interface WorkoutPlan {
  id: string;
  user_id: string;
  name: string;
  description: string;
  goal: string;
  duration_weeks: number;
  difficulty: ExperienceLevel;
  is_active: boolean;
  ai_generated: boolean;
  exercises: Exercise[];
}

export interface WorkoutSession {
  id: string;
  user_id: string;
  started_at: string;
  completed_at?: string;
  duration_minutes: number;
  calories_burned: number;
  exercises_completed: number;
  performance_score: number;
}

export interface ExerciseLog {
  id: string;
  exercise: Exercise;
  sets: number;
  reps: number;
  weight_kg: number;
  duration_seconds: number;
  form_accuracy: number;
  completed: boolean;
}

export interface NutritionPlan {
  id: string;
  daily_calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  meals_per_day: number;
  is_active: boolean;
}

export interface MealLog {
  id: string;
  meal_type: MealType;
  food_items: Array<{
    name: string;
    calories: number;
    protein_g: number;
    carbs_g: number;
    fat_g: number;
  }>;
  total_calories: number;
  total_protein_g: number;
  total_carbs_g: number;
  total_fat_g: number;
  logged_at: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  badge_icon: string;
  requirement_type: string;
  requirement_value: number;
  points: number;
  earned?: boolean;
  earned_at?: string;
}

export interface Friend {
  id: string;
  username: string;
  full_name: string;
  avatar_url?: string;
  status: 'pending' | 'accepted' | 'blocked';
  total_workouts: number;
  current_streak: number;
}

export interface Challenge {
  id: string;
  creator_id: string;
  name: string;
  description: string;
  challenge_type: ChallengeType;
  target_value: number;
  start_date: string;
  end_date: string;
  is_public: boolean;
  participants: number;
  current_progress?: number;
}

export interface UserStats {
  total_workouts: number;
  total_calories_burned: number;
  total_minutes_exercised: number;
  current_streak: number;
  longest_streak: number;
  total_points: number;
  level: number;
}
