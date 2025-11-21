import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EMOJI_OPTIONS = ['⭐', '🧘', '💧', '💪', '📚', '✍️', '🏃', '🎨', '🎵', '🍎', '😴', '🧠', '❤️', '🌟', '🎯', '🚀'];

const HabitForm = ({ show, onClose, onSubmit, initialData = null }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [icon, setIcon] = useState(initialData?.icon || '⭐');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit({ name: name.trim(), icon });
      setName('');
      setIcon('⭐');
      onClose();
    }
  };

  const handleClose = () => {
    setName('');
    setIcon('⭐');
    setShowEmojiPicker(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative frosted-glass-dark rounded-t-3xl sm:rounded-3xl p-6 shadow-apple-lg max-w-md w-full"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {initialData ? 'Edit Habit' : 'New Habit'}
              </h2>
              <button
                onClick={handleClose}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
              >
                <span className="text-gray-500 text-2xl leading-none">×</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Icon selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Icon
                </label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl hover:bg-gray-200 transition-colors"
                  >
                    {icon}
                  </button>

                  {showEmojiPicker && (
                    <motion.div
                      className="absolute top-20 left-0 bg-white rounded-2xl shadow-apple-lg p-3 grid grid-cols-8 gap-2 z-10"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {EMOJI_OPTIONS.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => {
                            setIcon(emoji);
                            setShowEmojiPicker(false);
                          }}
                          className="w-10 h-10 flex items-center justify-center text-2xl hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {emoji}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Name input */}
              <div>
                <label htmlFor="habit-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Habit Name
                </label>
                <input
                  id="habit-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Morning Meditation"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent transition-all"
                  autoFocus
                  maxLength={50}
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-2xl hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!name.trim()}
                  className="flex-1 px-4 py-3 bg-apple-blue text-white font-semibold rounded-2xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {initialData ? 'Save' : 'Create'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HabitForm;
