import { motion, AnimatePresence } from 'framer-motion';

const LevelUpModal = ({ show, level }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black bg-opacity-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative frosted-glass-dark rounded-3xl p-8 shadow-apple-lg max-w-sm w-full text-center"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          >
            <motion.div
              className="mb-4"
              animate={{
                rotate: [0, 10, -10, 10, 0],
                scale: [1, 1.1, 1.1, 1.1, 1],
              }}
              transition={{ duration: 0.6, times: [0, 0.2, 0.4, 0.6, 1] }}
            >
              <span className="text-7xl">🎉</span>
            </motion.div>

            <h2 className="text-3xl font-bold text-gray-900 mb-2">Level Up!</h2>
            <p className="text-lg text-gray-600 mb-4">
              You've reached Level <span className="text-apple-blue font-bold">{level}</span>
            </p>

            <motion.div
              className="inline-block bg-gradient-to-r from-apple-blue to-blue-500 text-white px-6 py-3 rounded-full font-semibold"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              Keep Going! 💪
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LevelUpModal;
