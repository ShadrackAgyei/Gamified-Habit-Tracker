import { motion } from 'framer-motion';
import { useState } from 'react';

const HabitCard = ({ habit, onToggle, onEdit, onDelete }) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleToggle = () => {
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 200);
    onToggle(habit.id);
  };

  return (
    <motion.div
      className={`relative frosted-glass rounded-2xl p-4 shadow-apple transition-all duration-200 ${
        habit.completed ? 'bg-opacity-50' : ''
      }`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-center gap-4">
        {/* Checkbox */}
        <motion.button
          onClick={handleToggle}
          className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            habit.completed
              ? 'bg-apple-blue border-apple-blue'
              : 'border-gray-300 bg-white'
          }`}
          animate={isPressed ? { scale: 0.9 } : { scale: 1 }}
        >
          {habit.completed && (
            <motion.svg
              className="w-5 h-5 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              viewBox="0 0 24 24"
              stroke="currentColor"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.path d="M5 13l4 4L19 7" />
            </motion.svg>
          )}
        </motion.button>

        {/* Habit info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{habit.icon}</span>
            <h3
              className={`font-semibold text-gray-900 transition-all ${
                habit.completed ? 'line-through text-gray-500' : ''
              }`}
            >
              {habit.name}
            </h3>
          </div>
          {habit.streak > 0 && (
            <div className="flex items-center gap-1 mt-1">
              <span className="text-sm">🔥</span>
              <span className="text-xs font-medium text-orange-500">
                {habit.streak} day streak
              </span>
            </div>
          )}
        </div>

        {/* XP Badge */}
        {habit.completed && (
          <motion.div
            className="flex-shrink-0 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            +10 XP
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default HabitCard;
