import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, DollarSign } from 'lucide-react';
import { locationSuggestions } from '../../data/mockProperties';
import { useDebounce } from '../../hooks/useDebounce';

export default function HeroSearchBar({ onSearch, initialFilters = {} }) {
  const [isSticky, setIsSticky] = useState(false);
  const [location, setLocation] = useState(initialFilters.location || '');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [minBudget, setMinBudget] = useState(initialFilters.minBudget || '');
  const [maxBudget, setMaxBudget] = useState(initialFilters.maxBudget || '');
  const [moveInDate, setMoveInDate] = useState(initialFilters.moveInDate || '');
  const [budgetError, setBudgetError] = useState('');
  
  const searchBarRef = useRef(null);
  const suggestionsRef = useRef(null);
  const debouncedLocation = useDebounce(location, 300);

  // Sticky behavior on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (searchBarRef.current) {
        const offset = searchBarRef.current.offsetTop;
        setIsSticky(window.scrollY > offset);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter location suggestions
  const filteredSuggestions = debouncedLocation
    ? locationSuggestions.filter(suggestion =>
        suggestion.name.toLowerCase().includes(debouncedLocation.toLowerCase())
      )
    : locationSuggestions;

  // Validate budget
  const validateBudget = () => {
    const min = parseFloat(minBudget);
    const max = parseFloat(maxBudget);
    
    if (minBudget && maxBudget && min > max) {
      setBudgetError('Minimum budget cannot exceed maximum budget');
      return false;
    }
    setBudgetError('');
    return true;
  };

  useEffect(() => {
    if (minBudget && maxBudget) {
      validateBudget();
    }
  }, [minBudget, maxBudget]);

  const handleSearch = () => {
    if (!validateBudget()) return;

    onSearch({
      location,
      minBudget: minBudget ? parseFloat(minBudget) : null,
      maxBudget: maxBudget ? parseFloat(maxBudget) : null,
      moveInDate: moveInDate || null,
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div
      ref={searchBarRef}
      className={`transition-all duration-300 ${
        isSticky ? 'fixed top-0 left-0 right-0 z-50 shadow-lg' : 'relative'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-white ${isSticky ? 'py-3' : 'py-6'} px-4 md:px-8`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Location Input */}
            <div className="relative" ref={suggestionsRef}>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter location"
                  aria-label="Location search"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[44px]"
                />
              </div>

              {/* Location Suggestions */}
              <AnimatePresence>
                {showSuggestions && filteredSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
                  >
                    {filteredSuggestions.map((suggestion) => (
                      <button
                        key={suggestion.id}
                        onClick={() => {
                          setLocation(suggestion.name);
                          setShowSuggestions(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors flex items-center gap-2 min-h-[44px]"
                      >
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{suggestion.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Budget Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Budget Range
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="number"
                    value={minBudget}
                    onChange={(e) => setMinBudget(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Min"
                    aria-label="Minimum budget"
                    className="w-full pl-10 pr-2 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[44px]"
                  />
                </div>
                <div className="relative flex-1">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="number"
                    value={maxBudget}
                    onChange={(e) => setMaxBudget(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Max"
                    aria-label="Maximum budget"
                    className="w-full pl-10 pr-2 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[44px]"
                  />
                </div>
              </div>
              {budgetError && (
                <p className="text-red-500 text-xs mt-1" role="alert">{budgetError}</p>
              )}
            </div>

            {/* Move-in Date */}
            <div>
              <label htmlFor="moveInDate" className="block text-sm font-medium text-gray-700 mb-1">
                Move-in Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  id="moveInDate"
                  type="date"
                  value={moveInDate}
                  onChange={(e) => setMoveInDate(e.target.value)}
                  onKeyPress={handleKeyPress}
                  min={new Date().toISOString().split('T')[0]}
                  aria-label="Move-in date"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[44px]"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSearch}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-medium min-h-[44px]"
                aria-label="Search properties"
              >
                <Search className="w-5 h-5" />
                Search
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
