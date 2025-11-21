import { useState, useEffect, useCallback } from 'react';
import {
  getHabits,
  getUserData,
  updateUserData,
  addHabit as addHabitToStorage,
  updateHabit as updateHabitInStorage,
  deleteHabit as deleteHabitFromStorage,
  toggleHabitCompletion as toggleInStorage,
  saveCompletions,
  isHabitCompletedToday,
  calculateHabitStreak,
  getCompletionStats,
  initializeDemoData,
} from '../utils/storage';
import {
  XP_PER_HABIT,
  calculateStreakBonus,
  calculateLevel,
  calculateXPForNextLevel,
  calculateXPProgress,
} from '../utils/constants';

export const useHabits = () => {
  const [habits, setHabits] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [xpGained, setXpGained] = useState(0);

  // Load initial data
  useEffect(() => {
    initializeDemoData();
    const loadedHabits = getHabits();
    const loadedUserData = getUserData();
    setHabits(loadedHabits);
    setUserData(loadedUserData);
    setLoading(false);
  }, []);

  // Add a new habit
  const addHabit = useCallback((habitData) => {
    const newHabit = addHabitToStorage(habitData);
    setHabits(prev => [...prev, newHabit]);
    return newHabit;
  }, []);

  // Update an existing habit
  const updateHabit = useCallback((habitId, updates) => {
    const updated = updateHabitInStorage(habitId, updates);
    if (updated) {
      setHabits(prev => prev.map(h => h.id === habitId ? updated : h));
    }
    return updated;
  }, []);

  // Delete a habit
  const deleteHabit = useCallback((habitId) => {
    const updated = deleteHabitFromStorage(habitId);
    setHabits(updated);
  }, []);

  // Toggle habit completion
  const toggleHabitCompletion = useCallback((habitId) => {
    const { completed, completions } = toggleInStorage(habitId);
    saveCompletions(completions);

    // Update habit streak
    const newStreak = calculateHabitStreak(habitId);
    const habit = habits.find(h => h.id === habitId);

    if (habit) {
      const updates = {
        currentStreak: newStreak,
        longestStreak: Math.max(newStreak, habit.longestStreak || 0),
        totalCompletions: completed
          ? (habit.totalCompletions || 0) + 1
          : Math.max(0, (habit.totalCompletions || 0) - 1),
      };
      updateHabit(habitId, updates);
    }

    // Update user XP
    if (completed) {
      const baseXP = XP_PER_HABIT;
      const bonusXP = calculateStreakBonus(newStreak);
      const totalXP = baseXP + bonusXP;

      const oldLevel = calculateLevel(userData.totalXP);
      const newTotalXP = userData.totalXP + totalXP;
      const newLevel = calculateLevel(newTotalXP);

      const updatedUserData = updateUserData({
        totalXP: newTotalXP,
        lastCheckIn: new Date().toISOString(),
      });

      setUserData(updatedUserData);
      setXpGained(totalXP);

      // Show level up animation if leveled up
      if (newLevel > oldLevel) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 3000);
      }

      // Hide XP gain notification after delay
      setTimeout(() => setXpGained(0), 2000);
    } else {
      // Remove XP if unchecking
      const baseXP = XP_PER_HABIT;
      const bonusXP = calculateStreakBonus(newStreak + 1); // Use old streak
      const totalXP = baseXP + bonusXP;

      const newTotalXP = Math.max(0, userData.totalXP - totalXP);
      const updatedUserData = updateUserData({
        totalXP: newTotalXP,
      });

      setUserData(updatedUserData);
    }

    return completed;
  }, [habits, userData, updateHabit]);

  // Get today's completion status for all habits
  const getTodayCompletions = useCallback(() => {
    return habits.map(habit => ({
      ...habit,
      completed: isHabitCompletedToday(habit.id),
      streak: calculateHabitStreak(habit.id),
    }));
  }, [habits]);

  // Get stats
  const getStats = useCallback((days = 7) => {
    return getCompletionStats(days);
  }, []);

  // Calculate current level and progress
  const level = userData ? calculateLevel(userData.totalXP) : 1;
  const xpProgress = userData ? calculateXPProgress(userData.totalXP) : 0;
  const xpForNextLevel = userData ? calculateXPForNextLevel(userData.totalXP) : XP_PER_HABIT;
  const currentLevelXP = userData ? userData.totalXP - ((level - 1) * 100) : 0;

  return {
    habits,
    userData,
    loading,
    level,
    xpProgress,
    xpForNextLevel,
    currentLevelXP,
    showLevelUp,
    xpGained,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
    getTodayCompletions,
    getStats,
  };
};
