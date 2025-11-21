import { motion, AnimatePresence } from 'framer-motion';

const XPNotification = ({ xp, show }) => {
  return (
    <AnimatePresence>
      {show && xp > 0 && (
        <motion.div
          className="fixed top-24 left-1/2 -translate-x-1/2 z-40"
          initial={{ opacity: 0, y: -20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          transition={{ duration: 0.3 }}
        >
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full shadow-lg font-semibold flex items-center gap-2">
            <span className="text-lg">✨</span>
            <span>+{xp} XP</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default XPNotification;
