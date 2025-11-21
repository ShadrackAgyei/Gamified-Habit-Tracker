import { motion } from 'framer-motion';

const ProgressBar = ({ progress, className = '' }) => {
  return (
    <div className={`relative h-2 bg-gray-200 rounded-full overflow-hidden ${className}`}>
      <motion.div
        className="absolute top-0 left-0 h-full bg-gradient-to-r from-apple-blue to-blue-500 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(progress, 100)}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  );
};

export default ProgressBar;
