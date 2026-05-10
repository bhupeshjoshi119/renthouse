/**
 * DARK MODE IMPLEMENTATION EXAMPLES
 * Copy and paste these examples into your components
 */

// ============================================
// EXAMPLE 1: Add to App.jsx (Simplest Method)
// ============================================

import FloatingDarkModeToggle from './components/FloatingDarkModeToggle';
import TestimonialsSectionDark from './components/TestimonialsSectionDark';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      {/* Your existing components */}
      <Navbar />
      <Hero />
      
      {/* Use dark mode testimonials */}
      <TestimonialsSectionDark />
      
      {/* Other sections */}
      <Footer />
      
      {/* Add floating toggle - appears in bottom-right corner */}
      <FloatingDarkModeToggle position="bottom-right" />
    </div>
  );
}

// ============================================
// EXAMPLE 2: Add Toggle to Navbar
// ============================================

import DarkModeToggle from './DarkModeToggle';

function Navbar() {
  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">
          Logo
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            Home
          </a>
          <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            About
          </a>
          
          {/* Add dark mode toggle */}
          <DarkModeToggle />
        </div>
      </div>
    </nav>
  );
}

// ============================================
// EXAMPLE 3: Make Any Component Dark Mode Ready
// ============================================

function MyComponent() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Section Title
        </h2>
        
        {/* Paragraph */}
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Description text that adapts to dark mode
        </p>
        
        {/* Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Card Title
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Card content
          </p>
        </div>
        
        {/* Button */}
        <button className="mt-6 px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors">
          Click Me
        </button>
      </div>
    </section>
  );
}

// ============================================
// EXAMPLE 4: Hero Section with Dark Mode
// ============================================

function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 flex items-center">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Find Your Perfect Home
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Discover thousands of rental properties in your area
        </p>
        <button className="px-8 py-4 bg-blue-600 dark:bg-blue-500 text-white rounded-full text-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 shadow-xl transition-all">
          Get Started
        </button>
      </div>
    </section>
  );
}

// ============================================
// EXAMPLE 5: Footer with Dark Mode
// ============================================

function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white dark:text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 dark:hover:text-blue-300">About</a></li>
              <li><a href="#" className="hover:text-blue-400 dark:hover:text-blue-300">Careers</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 dark:border-gray-700 mt-8 pt-8 text-center text-gray-400 dark:text-gray-500">
          © 2026 Your Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// ============================================
// EXAMPLE 6: Using Context (Advanced)
// ============================================

// In main.jsx:
import { DarkModeProvider } from './context/DarkModeContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DarkModeProvider>
      <App />
    </DarkModeProvider>
  </React.StrictMode>
);

// In any component:
import { useDarkMode } from '../context/DarkModeContext';

function CustomToggle() {
  const { isDark, toggleDarkMode } = useDarkMode();
  
  return (
    <button onClick={toggleDarkMode}>
      {isDark ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

// ============================================
// QUICK REFERENCE: Common Dark Mode Classes
// ============================================

/*
BACKGROUNDS:
- bg-white dark:bg-gray-900
- bg-gray-50 dark:bg-gray-800
- bg-gray-100 dark:bg-gray-700

TEXT:
- text-gray-900 dark:text-white
- text-gray-700 dark:text-gray-300
- text-gray-600 dark:text-gray-400
- text-gray-500 dark:text-gray-500

BORDERS:
- border-gray-200 dark:border-gray-700
- border-gray-300 dark:border-gray-600

BUTTONS:
- bg-blue-600 dark:bg-blue-500
- hover:bg-blue-700 dark:hover:bg-blue-600

SHADOWS:
- shadow-lg dark:shadow-gray-900/50
- shadow-xl dark:shadow-2xl

GRADIENTS:
- from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500
*/
