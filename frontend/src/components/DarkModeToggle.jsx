import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BsSun, BsMoon } from 'react-icons/bs';

const DarkModeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  // Check for saved theme preference or default to light mode
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDark(!isDark);
    
    if (!isDark) {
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
      className="relative w-16 h-8 bg-gray-200 dark:bg-gray-700 rounded-full p-1 cursor-pointer transition-colors duration-300 flex items-center"
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle dark mode"
    >
      {/* Toggle Circle */}
      <motion.div
        className="w-6 h-6 bg-white dark:bg-gray-900 rounded-full shadow-md flex items-center justify-center"
        animate={{
          x: isDark ? 32 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        {isDark ? (
          <BsMoon className="w-3 h-3 text-blue-400" />
        ) : (
          <BsSun className="w-3 h-3 text-yellow-500" />
        )}
      </motion.div>

      {/* Background Icons */}
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <BsSun className={`w-3 h-3 transition-opacity ${isDark ? 'opacity-30' : 'opacity-100'} text-yellow-500`} />
        <BsMoon className={`w-3 h-3 transition-opacity ${isDark ? 'opacity-100' : 'opacity-30'} text-blue-400`} />
      </div>
    </motion.button>
  );
};

export default DarkModeToggle;
