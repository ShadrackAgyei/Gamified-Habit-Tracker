import { motion } from 'framer-motion';

const StatItem = ({ icon, label, value, delay = 0 }) => (
  <motion.div
    className="flex flex-col items-center"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    <div className="text-2xl mb-1">{icon}</div>
    <div className="text-2xl font-bold text-gray-900">{value}</div>
    <div className="text-xs text-gray-500 font-medium">{label}</div>
  </motion.div>
);

const StatsCard = ({ stats, totalXP, longestStreak }) => {
  const weeklyStats = stats(7);
  const monthlyStats = stats(30);

  return (
    <motion.div
      className="frosted-glass rounded-3xl p-6 shadow-apple"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Progress</h2>

      <div className="grid grid-cols-3 gap-4">
        <StatItem
          icon="📊"
          label="Weekly"
          value={`${Math.round(weeklyStats.completionRate)}%`}
          delay={0.1}
        />
        <StatItem
          icon="🎯"
          label="Monthly"
          value={`${Math.round(monthlyStats.completionRate)}%`}
          delay={0.2}
        />
        <StatItem
          icon="⚡"
          label="Total XP"
          value={totalXP}
          delay={0.3}
        />
      </div>

      {longestStreak > 0 && (
        <motion.div
          className="mt-4 pt-4 border-t border-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">🏆</span>
            <span className="text-sm text-gray-600">
              Longest Streak: <span className="font-semibold text-gray-900">{longestStreak} days</span>
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StatsCard;
