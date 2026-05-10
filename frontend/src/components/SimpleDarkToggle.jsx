import { motion } from 'framer-motion';
import { BsSun, BsMoon } from 'react-icons/bs';

/**
 * Simple Dark Mode Toggle
 * Converts entire app: Black background + White text
 */
const SimpleDarkToggle = ({ isDark, setIsDark }) => {
  
  const toggleDarkMode = () => {
    const newValue = !isDark;
    setIsDark(newValue);
    
    if (newValue) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <motion.button
      onClick={toggleDarkMode}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 dark:from-yellow-400 dark:to-orange-500 shadow-lg flex items-center justify-center text-white transition-all duration-300"
      aria-label="Toggle dark mode"
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      <motion.div
        animate={{ rotate: isDark ? 360 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {isDark ? (
          <BsMoon className="w-6 h-6" />
        ) : (
          <BsSun className="w-6 h-6" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default SimpleDarkToggle;
