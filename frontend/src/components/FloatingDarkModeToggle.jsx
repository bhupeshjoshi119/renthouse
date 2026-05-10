import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsSun, BsMoon, BsGearFill } from 'react-icons/bs';

/**
 * Floating Dark Mode Toggle - A beautiful floating button with options
 * Can be placed anywhere in your app without modifying existing code
 */
const FloatingDarkModeToggle = ({ position = 'bottom-right' }) => {
  const [isDark, setIsDark] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Position classes
  const positions = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6',
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    setIsOpen(false);
  };

  const setSystemTheme = () => {
    localStorage.removeItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(prefersDark);
    
    if (prefersDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    setIsOpen(false);
  };

  return (
    <div className={`fixed ${positions[position]} z-50`}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-20 right-0 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-4 mb-2 border border-gray-200 dark:border-gray-700 min-w-50"
          >
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              Theme
            </p>
            
            {/* Light Mode Option */}
            <motion.button
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setIsDark(false);
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl mb-2 transition-all ${
                !isDark && localStorage.getItem('theme') === 'light'
                  ? 'bg-blue-50 dark:bg-blue-900 border-2 border-blue-500'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <BsSun className="w-5 h-5 text-yellow-500" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Light</span>
            </motion.button>

            {/* Dark Mode Option */}
            <motion.button
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={toggleDarkMode}
              className={`w-full flex items-center gap-3 p-3 rounded-xl mb-2 transition-all ${
                isDark && localStorage.getItem('theme') === 'dark'
                  ? 'bg-blue-50 dark:bg-blue-900 border-2 border-blue-500'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <BsMoon className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">Dark</span>
            </motion.button>

            {/* System Theme Option */}
            <motion.button
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={setSystemTheme}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                !localStorage.getItem('theme')
                  ? 'bg-blue-50 dark:bg-blue-900 border-2 border-blue-500'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <BsGearFill className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              <span className="text-sm font-medium text-gray-900 dark:text-white">System</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-linear-10-gradient-to-br from-blue-500 to-purple-600 dark:from-blue-600 dark:to-purple-700 shadow-2xl flex items-center justify-center text-white hover:shadow-blue-500/50 transition-all duration-300"
        aria-label="Toggle theme menu"
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isDark ? (
            <BsMoon className="w-6 h-6" />
          ) : (
            <BsSun className="w-6 h-6" />
          )}
        </motion.div>
      </motion.button>

      {/* Pulse Animation Ring */}
      <motion.div
        className="absolute inset-0 rounded-full bg-blue-500 opacity-20"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0, 0.2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default FloatingDarkModeToggle;
