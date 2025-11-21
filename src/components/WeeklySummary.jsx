import { motion } from 'framer-motion';

const WeeklySummary = ({ stats }) => {
  const weeklyData = stats(7);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <motion.div
      className="frosted-glass rounded-3xl p-6 shadow-apple"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h2 className="text-lg font-semibold text-gray-900 mb-4">This Week</h2>

      <div className="grid grid-cols-7 gap-2">
        {weeklyData.dailyCompletions.map((day, index) => {
          const date = new Date(day.date);
          const dayName = days[date.getDay()];
          const isToday = new Date().toISOString().split('T')[0] === day.date;

          return (
            <motion.div
              key={day.date}
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <span className={`text-xs font-medium ${isToday ? 'text-apple-blue' : 'text-gray-500'}`}>
                {dayName}
              </span>

              <div className="relative w-full">
                <div className="h-20 bg-gray-100 rounded-lg overflow-hidden">
                  <motion.div
                    className={`absolute bottom-0 w-full rounded-lg ${
                      day.percentage === 100
                        ? 'bg-gradient-to-t from-green-500 to-emerald-400'
                        : day.percentage > 0
                        ? 'bg-gradient-to-t from-apple-blue to-blue-400'
                        : 'bg-gray-200'
                    }`}
                    initial={{ height: 0 }}
                    animate={{ height: `${day.percentage}%` }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                  />
                </div>

                {day.percentage === 100 && (
                  <motion.div
                    className="absolute -top-1 left-1/2 -translate-x-1/2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                  >
                    <span className="text-lg">✨</span>
                  </motion.div>
                )}
              </div>

              <span className="text-xs text-gray-400">
                {day.count}/{day.total}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Week Completion</span>
          <span className="text-lg font-bold text-gray-900">
            {Math.round(weeklyData.completionRate)}%
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeeklySummary;
