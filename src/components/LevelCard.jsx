import { motion } from 'framer-motion';
import ProgressBar from './ProgressBar';

const LevelCard = ({ level, xpProgress, currentLevelXP, xpForNextLevel }) => {
  return (
    <motion.div
      className="frosted-glass-dark rounded-3xl p-6 shadow-apple-lg"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-gray-500 font-medium">Level</p>
          <h1 className="text-5xl font-bold text-apple-blue text-shadow">{level}</h1>
        </div>
        <div className="w-20 h-20 bg-gradient-to-br from-apple-blue to-blue-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-3xl">⭐</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 font-medium">XP Progress</span>
          <span className="text-gray-900 font-semibold">
            {currentLevelXP} / {100}
          </span>
        </div>
        <ProgressBar progress={xpProgress} />
        <p className="text-xs text-gray-500 text-center mt-2">
          {Math.ceil(100 - currentLevelXP)} XP to Level {level + 1}
        </p>
      </div>
    </motion.div>
  );
};

export default LevelCard;
