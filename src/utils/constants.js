// XP and Leveling constants
export const XP_PER_HABIT = 10;
export const XP_PER_LEVEL = 100;
export const STREAK_BONUS_MULTIPLIER = 0.5; // 50% bonus XP per streak milestone

// Streak milestones for bonus XP
export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 90, 180, 365];

// LocalStorage keys
export const STORAGE_KEYS = {
  HABITS: 'habits',
  USER_DATA: 'userData',
  COMPLETIONS: 'completions',
};

// App configuration
export const APP_CONFIG = {
  MAX_HABITS: 20,
  STATS_HISTORY_DAYS: 30,
};

// Calculate XP with streak bonus
export const calculateStreakBonus = (streak) => {
  const milestone = STREAK_MILESTONES.filter(m => streak >= m).length;
  return Math.floor(XP_PER_HABIT * (milestone * STREAK_BONUS_MULTIPLIER));
};

// Calculate level from XP
export const calculateLevel = (xp) => {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
};

// Calculate XP needed for next level
export const calculateXPForNextLevel = (currentXP) => {
  const currentLevel = calculateLevel(currentXP);
  return currentLevel * XP_PER_LEVEL;
};

// Calculate XP progress percentage
export const calculateXPProgress = (currentXP) => {
  const currentLevelXP = (calculateLevel(currentXP) - 1) * XP_PER_LEVEL;
  const xpInCurrentLevel = currentXP - currentLevelXP;
  return (xpInCurrentLevel / XP_PER_LEVEL) * 100;
};
