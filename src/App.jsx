import { useState } from 'react';
import { motion } from 'framer-motion';
import { useHabits } from './hooks/useHabits';
import LevelCard from './components/LevelCard';
import HabitCard from './components/HabitCard';
import StatsCard from './components/StatsCard';
import WeeklySummary from './components/WeeklySummary';
import HabitForm from './components/HabitForm';
import LevelUpModal from './components/LevelUpModal';
import XPNotification from './components/XPNotification';

function App() {
  const {
    habits,
    userData,
    loading,
    level,
    xpProgress,
    currentLevelXP,
    showLevelUp,
    xpGained,
    addHabit,
    toggleHabitCompletion,
    getTodayCompletions,
    getStats,
  } = useHabits();

  const [showHabitForm, setShowHabitForm] = useState(false);
  const [activeView, setActiveView] = useState('today'); // 'today' or 'stats'

  const todayHabits = getTodayCompletions();
  const completedCount = todayHabits.filter(h => h.completed).length;
  const totalHabits = todayHabits.length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div
          className="text-4xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          ⭐
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 frosted-glass border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Habits</h1>
              <p className="text-sm text-gray-500">
                {completedCount} of {totalHabits} completed today
              </p>
            </div>
            <button
              onClick={() => setShowHabitForm(true)}
              className="w-12 h-12 bg-apple-blue text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-all active:scale-95"
            >
              <span className="text-2xl leading-none">+</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Level Card */}
        <LevelCard
          level={level}
          xpProgress={xpProgress}
          currentLevelXP={currentLevelXP}
          xpForNextLevel={100}
        />

        {/* View Toggle */}
        <div className="flex gap-2 p-1 bg-white rounded-2xl shadow-apple">
          <button
            onClick={() => setActiveView('today')}
            className={`flex-1 py-2 px-4 rounded-xl font-semibold text-sm transition-all ${
              activeView === 'today'
                ? 'bg-apple-blue text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Today
          </button>
          <button
            onClick={() => setActiveView('stats')}
            className={`flex-1 py-2 px-4 rounded-xl font-semibold text-sm transition-all ${
              activeView === 'stats'
                ? 'bg-apple-blue text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Statistics
          </button>
        </div>

        {/* Today's Habits View */}
        {activeView === 'today' && (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {todayHabits.length === 0 ? (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="text-6xl mb-4 block">🎯</span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No habits yet</h3>
                <p className="text-gray-500 mb-6">
                  Create your first habit to start building better routines
                </p>
                <button
                  onClick={() => setShowHabitForm(true)}
                  className="px-6 py-3 bg-apple-blue text-white font-semibold rounded-full hover:bg-blue-600 transition-colors"
                >
                  Create Habit
                </button>
              </motion.div>
            ) : (
              todayHabits.map((habit, index) => (
                <motion.div
                  key={habit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <HabitCard
                    habit={habit}
                    onToggle={toggleHabitCompletion}
                  />
                </motion.div>
              ))
            )}
          </motion.div>
        )}

        {/* Statistics View */}
        {activeView === 'stats' && (
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <WeeklySummary stats={getStats} />
            <StatsCard
              stats={getStats}
              totalXP={userData?.totalXP || 0}
              longestStreak={userData?.longestStreak || 0}
            />
          </motion.div>
        )}
      </main>

      {/* Modals and Notifications */}
      <HabitForm
        show={showHabitForm}
        onClose={() => setShowHabitForm(false)}
        onSubmit={addHabit}
      />

      <LevelUpModal show={showLevelUp} level={level} />

      <XPNotification xp={xpGained} show={xpGained > 0} />
    </div>
  );
}

export default App;
