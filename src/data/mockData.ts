// src/data/mockData.ts

import type { Exercise, WorkoutPlan, Achievement, Friend, Challenge, UserStats, User, NutritionPlan, MealLog, WorkoutSession } from '../types';

export const currentUser: User = {
  id: '1',
  username: 'fitwarrior',
  full_name: 'Alex Johnson',
  avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
  fitness_goal: 'muscle_gain',
  experience_level: 'intermediate',
  height_cm: 175,
  weight_kg: 75,
  target_weight_kg: 80,
  age: 28,
  gender: 'male',
  dietary_restrictions: []
};

// --- Populated Mock Data (Retained for testing) ---

export const populatedUserStats: UserStats = {
  total_workouts: 47,
  total_calories_burned: 8750,
  total_minutes_exercised: 1420,
  current_streak: 8,
  longest_streak: 15,
  total_points: 485,
  level: 5
};

export const populatedNutritionPlan: NutritionPlan = {
  id: '1',
  daily_calories: 2800,
  protein_g: 180,
  carbs_g: 300,
  fat_g: 80,
  meals_per_day: 5,
  is_active: true
};

export const populatedTodaysMeals: MealLog[] = [
  {
    id: '1',
    meal_type: 'breakfast',
    food_items: [
      { name: 'Oatmeal with berries', calories: 350, protein_g: 12, carbs_g: 65, fat_g: 8 },
      { name: 'Protein shake', calories: 200, protein_g: 40, carbs_g: 10, fat_g: 2 }
    ],
    total_calories: 550,
    total_protein_g: 52,
    total_carbs_g: 75,
    total_fat_g: 10,
    logged_at: '2025-10-03T08:00:00'
  },
  {
    id: '2',
    meal_type: 'lunch',
    food_items: [
      { name: 'Grilled chicken breast', calories: 280, protein_g: 53, carbs_g: 0, fat_g: 6 },
      { name: 'Brown rice', calories: 220, protein_g: 5, carbs_g: 45, fat_g: 2 },
      { name: 'Mixed vegetables', calories: 100, protein_g: 4, carbs_g: 20, fat_g: 1 }
    ],
    total_calories: 600,
    total_protein_g: 62,
    total_carbs_g: 65,
    total_fat_g: 9,
    logged_at: '2025-10-03T13:00:00'
  }
];

export const populatedChallenges: Challenge[] = [
  {
    id: '1',
    creator_id: '2',
    name: '30-Day Fitness Challenge',
    description: 'Complete 30 workouts in 30 days',
    challenge_type: 'workout_count',
    target_value: 30,
    start_date: '2025-10-01',
    end_date: '2025-10-31',
    is_public: true,
    participants: 247,
    current_progress: 3
  },
  {
    id: '2',
    creator_id: '3',
    name: 'Calorie Burn Challenge',
    description: 'Burn 10,000 calories this month',
    challenge_type: 'calories',
    target_value: 10000,
    start_date: '2025-10-01',
    end_date: '2025-10-31',
    is_public: true,
    participants: 189,
    current_progress: 850
  },
  {
    id: '3',
    creator_id: '1',
    name: 'Streak Master',
    description: 'Maintain a 14-day workout streak',
    challenge_type: 'streak',
    target_value: 14,
    start_date: '2025-10-01',
    end_date: '2025-10-14',
    is_public: false,
    participants: 5,
    current_progress: 3
  }
];

// --- Zero-State Mock Data (For new user initialization) ---

export const ZERO_USER_STATS: UserStats = {
  total_workouts: 0,
  total_calories_burned: 0,
  total_minutes_exercised: 0,
  current_streak: 0,
  longest_streak: 0,
  total_points: 0,
  level: 1 
};

export const ZERO_NUTRITION_PLAN: NutritionPlan = {
  id: '1',
  daily_calories: 2200, 
  protein_g: 120,
  carbs_g: 250,
  fat_g: 60,
  meals_per_day: 3,
  is_active: true
};

export const ZERO_MEAL_LOGS: MealLog[] = [];

// Base Workout plan always has exercises, but difficulty is beginner
export const initialWorkoutPlan: WorkoutPlan = {
    id: '1',
    user_id: '1',
    name: 'Starter Fitness Program',
    description: 'AI-generated quick-start routine for general fitness.',
    goal: 'general_fitness',
    duration_weeks: 4,
    difficulty: 'beginner',
    is_active: true,
    ai_generated: true,
    exercises: [
        { id: '2', name: 'Squats', description: 'Fundamental lower body strength exercise', category: 'strength', muscle_groups: ['quadriceps', 'glutes', 'hamstrings'], equipment_needed: [], difficulty: 'beginner', video_url: 'https://example.com/squats', instructions: ['Stand with feet shoulder-width apart', 'Lower hips back and down', 'Keep chest up', 'Return to standing'], calories_per_minute: 8 },
        { id: '1', name: 'Push-ups', description: 'Classic bodyweight chest and tricep exercise', category: 'strength', muscle_groups: ['chest', 'triceps', 'shoulders'], equipment_needed: [], difficulty: 'beginner', video_url: 'https://example.com/pushups', instructions: ['Start in plank position', 'Lower chest to ground', 'Push back up', 'Repeat'], calories_per_minute: 7 },
        { id: '4', name: 'Plank', description: 'Core stability exercise', category: 'strength', muscle_groups: ['core', 'shoulders'], equipment_needed: [], difficulty: 'beginner', video_url: 'https://example.com/plank', instructions: ['Start on forearms and toes', 'Keep body straight', 'Hold position', 'Breathe steadily'], calories_per_minute: 5 },
    ]
};

export const ZERO_CHALLENGES: Challenge[] = populatedChallenges.map(challenge => ({
    ...challenge,
    participants: 1, 
    current_progress: 0, 
}));


// --- RENAME ORIGINAL EXPORTS FOR BACKWARD COMPATIBILITY & CLARITY ---
export const userStats = populatedUserStats;
export const nutritionPlan = populatedNutritionPlan;
export const todaysMeals = populatedTodaysMeals;
export const challenges = populatedChallenges;
export const workoutPlan = initialWorkoutPlan; 

export const exercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    description: 'Classic bodyweight chest and tricep exercise',
    category: 'strength',
    muscle_groups: ['chest', 'triceps', 'shoulders'],
    equipment_needed: [],
    difficulty: 'beginner',
    video_url: 'https://example.com/pushups',
    instructions: ['Start in plank position', 'Lower chest to ground', 'Push back up', 'Repeat'],
    calories_per_minute: 7
  },
  {
    id: '2',
    name: 'Squats',
    description: 'Fundamental lower body strength exercise',
    category: 'strength',
    muscle_groups: ['quadriceps', 'glutes', 'hamstrings'],
    equipment_needed: [],
    difficulty: 'beginner',
    video_url: 'https://example.com/squats',
    instructions: ['Stand with feet shoulder-width apart', 'Lower hips back and down', 'Keep chest up', 'Return to standing'],
    calories_per_minute: 8
  },
  {
    id: '3',
    name: 'Burpees',
    description: 'Full body cardio and strength exercise',
    category: 'cardio',
    muscle_groups: ['full body'],
    equipment_needed: [],
    difficulty: 'intermediate',
    video_url: 'https://example.com/burpees',
    instructions: ['Start standing', 'Drop to plank', 'Do a push-up', 'Jump feet forward', 'Jump up'],
    calories_per_minute: 10
  },
  {
    id: '4',
    name: 'Plank',
    description: 'Core stability exercise',
    category: 'strength',
    muscle_groups: ['core', 'shoulders'],
    equipment_needed: [],
    difficulty: 'beginner',
    video_url: 'https://example.com/plank',
    instructions: ['Start on forearms and toes', 'Keep body straight', 'Hold position', 'Breathe steadily'],
    calories_per_minute: 5
  },
  {
    id: '5',
    name: 'Mountain Climbers',
    description: 'Dynamic cardio and core exercise',
    category: 'cardio',
    muscle_groups: ['core', 'shoulders', 'legs'],
    equipment_needed: [],
    difficulty: 'intermediate',
    video_url: 'https://example.com/mountain-climbers',
    instructions: ['Start in plank position', 'Bring knee to chest', 'Alternate legs quickly', 'Keep hips low'],
    calories_per_minute: 9
  },
  {
    id: '6',
    name: 'Lunges',
    description: 'Single-leg strength exercise',
    category: 'strength',
    muscle_groups: ['quadriceps', 'glutes', 'hamstrings'],
    equipment_needed: [],
    difficulty: 'beginner',
    video_url: 'https://example.com/lunges',
    instructions: ['Step forward', 'Lower back knee', 'Push back to start', 'Alternate legs'],
    calories_per_minute: 7
  }
];

export const achievements: Achievement[] = [
  {
    id: '1',
    name: 'First Workout',
    description: 'Complete your first workout session',
    badge_icon: 'trophy',
    requirement_type: 'workout_count',
    requirement_value: 1,
    points: 10,
    earned: true,
    earned_at: '2025-09-15'
  },
  {
    id: '2',
    name: 'Week Warrior',
    description: 'Maintain a 7-day workout streak',
    badge_icon: 'flame',
    requirement_type: 'streak',
    requirement_value: 7,
    points: 50,
    earned: true,
    earned_at: '2025-09-22'
  },
  {
    id: '3',
    name: 'Calorie Crusher',
    description: 'Burn 5000 total calories',
    badge_icon: 'zap',
    requirement_type: 'calories',
    requirement_value: 5000,
    points: 100,
    earned: true,
    earned_at: '2025-09-28'
  },
  {
    id: '4',
    name: 'Social Butterfly',
    description: 'Add 5 friends',
    badge_icon: 'users',
    requirement_type: 'social',
    requirement_value: 5,
    points: 25,
    earned: false
  },
  {
    id: '5',
    name: 'Century Club',
    description: 'Complete 100 workouts',
    badge_icon: 'award',
    requirement_type: 'workout_count',
    requirement_value: 100,
    points: 500,
    earned: false
  }
];

export const friends: Friend[] = [
  {
    id: '2',
    username: 'sarah_fitness',
    full_name: 'Sarah Miller',
    avatar_url: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
    status: 'accepted',
    total_workouts: 87,
    current_streak: 12
  },
  {
    id: '3',
    username: 'mike_strong',
    full_name: 'Mike Chen',
    avatar_url: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
    status: 'accepted',
    total_workouts: 143,
    current_streak: 23
  },
  {
    id: '4',
    username: 'emma_yoga',
    full_name: 'Emma Rodriguez',
    avatar_url: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
    status: 'accepted',
    total_workouts: 201,
    current_streak: 45
  }
];

export const recentSessions: WorkoutSession[] = [
  {
    id: '1',
    user_id: '1',
    started_at: '2025-10-02T06:00:00',
    completed_at: '2025-10-02T06:45:00',
    duration_minutes: 45,
    calories_burned: 380,
    exercises_completed: 6,
    performance_score: 92
  },
  {
    id: '2',
    user_id: '1',
    started_at: '2025-10-01T18:00:00',
    completed_at: '2025-10-01T18:35:00',
    duration_minutes: 35,
    calories_burned: 310,
    exercises_completed: 5,
    performance_score: 88
  },
  {
    id: '3',
    user_id: '1',
    started_at: '2025-09-30T06:30:00',
    completed_at: '2025-09-30T07:10:00',
    duration_minutes: 40,
    calories_burned: 350,
    exercises_completed: 6,
    performance_score: 95
  }
];