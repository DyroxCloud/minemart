import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

interface Props {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function ThemeToggle({ darkMode, toggleDarkMode }: Props) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      onClick={toggleDarkMode}
      className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-2xl transition-all duration-500 group ${
        darkMode
          ? 'bg-dark-card border border-cyan-primary/20 hover:border-cyan-primary/50 hover:shadow-cyan-primary/20'
          : 'bg-white border border-gray-200 hover:border-cyan-dark/50 hover:shadow-xl'
      }`}
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
    >
      <AnimatePresence mode="wait">
        {darkMode ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Sun size={24} className="text-yellow-400" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Moon size={24} className="text-indigo-600" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tooltip */}
      <div
        className={`absolute bottom-full right-0 mb-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
          darkMode
            ? 'bg-dark-surface text-gray-300'
            : 'bg-gray-800 text-white'
        }`}
      >
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </div>

      {/* Glow */}
      <div className={`absolute inset-0 rounded-2xl transition-opacity ${
        darkMode ? 'animate-pulse-glow' : ''
      }`} />
    </motion.button>
  );
}
