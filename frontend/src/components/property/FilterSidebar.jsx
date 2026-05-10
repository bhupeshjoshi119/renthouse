import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';
import {
  propertyTypes,
  bhkOptions,
  furnishingTypes,
  amenityOptions,
  sortOptions,
} from '../../data/mockProperties';

export default function FilterSidebar({ filters, onFilterChange, isOpen, onToggle }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const [expandedSections, setExpandedSections] = useState({
    propertyType: true,
    bhk: true,
    furnishing: true,
    amenities: true,
    sort: true,
  });

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleMultiSelect = (key, value) => {
    const currentValues = localFilters[key] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    handleFilterChange(key, newValues);
  };

  const clearFilters = () => {
    const clearedFilters = {
      propertyTypes: [],
      bhkTypes: [],
      furnishingTypes: [],
      amenities: [],
      sortBy: 'newest',
    };
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const activeFilterCount = 
    (localFilters.propertyTypes?.length || 0) +
    (localFilters.bhkTypes?.length || 0) +
    (localFilters.furnishingTypes?.length || 0) +
    (localFilters.amenities?.length || 0);

  const removeFilter = (key, value) => {
    const currentValues = localFilters[key] || [];
    const newValues = currentValues.filter((v) => v !== value);
    handleFilterChange(key, newValues);
  };

  const FilterSection = ({ title, sectionKey, children }) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="w-full flex items-center justify-between py-3 text-left font-semibold text-gray-900 hover:text-blue-600 transition-colors bg-gray-50 px-3 rounded-lg"
        aria-expanded={expandedSections[sectionKey]}
      >
        <span className="text-base">{title}</span>
        {expandedSections[sectionKey] ? (
          <ChevronUp className="w-5 h-5 text-blue-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>
      <AnimatePresence>
        {expandedSections[sectionKey] && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden pt-3"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggle}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : '-100%',
        }}
        className={`fixed md:sticky top-20 left-0 h-screen md:h-auto w-80 bg-white shadow-xl md:shadow-lg z-50 md:z-0 overflow-y-auto border-r border-gray-200 ${
          isOpen ? 'block' : 'hidden md:block'
        }`}
        role="complementary"
        aria-label="Property filters"
      >
        <div className="p-6 md:ml-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-200">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <SlidersHorizontal className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                {activeFilterCount > 0 && (
                  <span className="text-xs text-blue-600 font-medium">
                    {activeFilterCount} active
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={onToggle}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close filters"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Active Filters Chips */}
          {activeFilterCount > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {localFilters.propertyTypes?.map((type) => (
                <FilterChip
                  key={type}
                  label={type}
                  onRemove={() => removeFilter('propertyTypes', type)}
                />
              ))}
              {localFilters.bhkTypes?.map((bhk) => (
                <FilterChip
                  key={bhk}
                  label={bhk}
                  onRemove={() => removeFilter('bhkTypes', bhk)}
                />
              ))}
              {localFilters.furnishingTypes?.map((furnishing) => (
                <FilterChip
                  key={furnishing}
                  label={furnishing}
                  onRemove={() => removeFilter('furnishingTypes', furnishing)}
                />
              ))}
              {localFilters.amenities?.map((amenity) => (
                <FilterChip
                  key={amenity}
                  label={amenity}
                  onRemove={() => removeFilter('amenities', amenity)}
                />
              ))}
            </div>
          )}

          {/* Clear All Button */}
          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="w-full mb-6 py-3 px-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700 hover:bg-red-100 transition-colors font-semibold flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Clear All Filters
            </button>
          )}

          {/* Property Type Filter */}
          <FilterSection title="Property Type" sectionKey="propertyType">
            <div className="space-y-3 mt-3 px-2">
              {propertyTypes.map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group p-2 hover:bg-blue-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={localFilters.propertyTypes?.includes(type) || false}
                    onChange={() => handleMultiSelect('propertyTypes', type)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 group-hover:text-blue-600 transition-colors font-medium">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* BHK Filter */}
          <FilterSection title="BHK Configuration" sectionKey="bhk">
            <div className="space-y-3 mt-3 px-2">
              {bhkOptions.map((bhk) => (
                <label key={bhk} className="flex items-center gap-3 cursor-pointer group p-2 hover:bg-blue-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={localFilters.bhkTypes?.includes(bhk) || false}
                    onChange={() => handleMultiSelect('bhkTypes', bhk)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 group-hover:text-blue-600 transition-colors font-medium">
                    {bhk}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Furnishing Type Filter */}
          <FilterSection title="Furnishing Type" sectionKey="furnishing">
            <div className="space-y-3 mt-3 px-2">
              {furnishingTypes.map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group p-2 hover:bg-blue-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={localFilters.furnishingTypes?.includes(type) || false}
                    onChange={() => handleMultiSelect('furnishingTypes', type)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 group-hover:text-blue-600 transition-colors font-medium">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Amenities Filter */}
          <FilterSection title="Amenities" sectionKey="amenities">
            <div className="space-y-3 mt-3 px-2">
              {amenityOptions.map((amenity) => (
                <label key={amenity} className="flex items-center gap-3 cursor-pointer group p-2 hover:bg-blue-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    checked={localFilters.amenities?.includes(amenity) || false}
                    onChange={() => handleMultiSelect('amenities', amenity)}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 group-hover:text-blue-600 transition-colors font-medium">
                    {amenity}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Sort Options */}
          <FilterSection title="Sort By" sectionKey="sort">
            <div className="space-y-3 mt-3 px-2">
              {sortOptions.map((option) => (
                <label key={option.value} className="flex items-center gap-3 cursor-pointer group p-2 hover:bg-blue-50 rounded-lg transition-colors">
                  <input
                    type="radio"
                    name="sortBy"
                    checked={localFilters.sortBy === option.value}
                    onChange={() => handleFilterChange('sortBy', option.value)}
                    className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 group-hover:text-blue-600 transition-colors font-medium">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>
        </div>
      </motion.aside>
    </>
  );
}

function FilterChip({ label, onRemove }) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      className="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
    >
      <span>{label}</span>
      <button
        onClick={onRemove}
        className="hover:bg-blue-200 rounded-full p-0.5 transition-colors"
        aria-label={`Remove ${label} filter`}
      >
        <X className="w-3 h-3" />
      </button>
    </motion.div>
  );
}
