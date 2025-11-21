import { STORAGE_KEYS } from './constants';

// Generic localStorage helpers
export const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

export const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error);
    return false;
  }
};

// User data operations
export const getUserData = () => {
  return getFromStorage(STORAGE_KEYS.USER_DATA, {
    totalXP: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastCheckIn: null,
    joinedDate: new Date().toISOString(),
  });
};

export const updateUserData = (updates) => {
  const currentData = getUserData();
  const newData = { ...currentData, ...updates };
  setToStorage(STORAGE_KEYS.USER_DATA, newData);
  return newData;
};

// Habit operations
export const getHabits = () => {
  return getFromStorage(STORAGE_KEYS.HABITS, []);
};

export const saveHabits = (habits) => {
  return setToStorage(STORAGE_KEYS.HABITS, habits);
};

export const addHabit = (habit) => {
  const habits = getHabits();
  const newHabit = {
    id: Date.now().toString(),
    name: habit.name,
    icon: habit.icon || '⭐',
    createdAt: new Date().toISOString(),
    currentStreak: 0,
    longestStreak: 0,
    totalCompletions: 0,
  };
  habits.push(newHabit);
  saveHabits(habits);
  return newHabit;
};

export const updateHabit = (habitId, updates) => {
  const habits = getHabits();
  const index = habits.findIndex(h => h.id === habitId);
  if (index !== -1) {
    habits[index] = { ...habits[index], ...updates };
    saveHabits(habits);
    return habits[index];
  }
  return null;
};

export const deleteHabit = (habitId) => {
  const habits = getHabits();
  const filtered = habits.filter(h => h.id !== habitId);
  saveHabits(filtered);
  return filtered;
};

// Completion tracking
export const getCompletions = () => {
  return getFromStorage(STORAGE_KEYS.COMPLETIONS, {});
};

export const isHabitCompletedToday = (habitId) => {
  const completions = getCompletions();
  const today = new Date().toISOString().split('T')[0];
  return completions[today]?.includes(habitId) || false;
};

export const toggleHabitCompletion = (habitId) => {
  const completions = getCompletions();
  const today = new Date().toISOString().split('T')[0];

  if (!completions[today]) {
    completions[today] = [];
  }

  const index = completions[today].indexOf(habitId);
  if (index > -1) {
    // Remove completion
    completions[today].splice(index, 1);
    return { completed: false, completions };
  } else {
    // Add completion
    completions[today].push(habitId);
    return { completed: true, completions };
  }
};

export const saveCompletions = (completions) => {
  return setToStorage(STORAGE_KEYS.COMPLETIONS, completions);
};

// Calculate streak for a habit
export const calculateHabitStreak = (habitId) => {
  const completions = getCompletions();
  let streak = 0;
  let date = new Date();

  // Check if completed today, if not, start from yesterday
  const today = date.toISOString().split('T')[0];
  if (!completions[today]?.includes(habitId)) {
    date.setDate(date.getDate() - 1);
  }

  while (true) {
    const dateStr = date.toISOString().split('T')[0];
    if (completions[dateStr]?.includes(habitId)) {
      streak++;
      date.setDate(date.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

// Get completion stats for a date range
export const getCompletionStats = (days = 7) => {
  const completions = getCompletions();
  const habits = getHabits();
  const stats = {
    totalCompletions: 0,
    dailyCompletions: [],
  };

  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const dayCompletions = completions[dateStr]?.length || 0;

    stats.dailyCompletions.unshift({
      date: dateStr,
      count: dayCompletions,
      total: habits.length,
      percentage: habits.length > 0 ? (dayCompletions / habits.length) * 100 : 0,
    });

    stats.totalCompletions += dayCompletions;
  }

  const possibleCompletions = habits.length * days;
  stats.completionRate = possibleCompletions > 0
    ? (stats.totalCompletions / possibleCompletions) * 100
    : 0;

  return stats;
};

// Initialize with demo habits if first time user
export const initializeDemoData = () => {
  const habits = getHabits();
  if (habits.length === 0) {
    const demoHabits = [
      { name: 'Morning Meditation', icon: '🧘' },
      { name: 'Drink Water', icon: '💧' },
      { name: 'Exercise', icon: '💪' },
      { name: 'Read', icon: '📚' },
      { name: 'Journal', icon: '✍️' },
    ];

    demoHabits.forEach(habit => addHabit(habit));
  }
};
