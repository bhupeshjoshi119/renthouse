import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Heart, GitCompare, X } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import HeroSearchBar from '../components/property/HeroSearchBar';
import FilterSidebar from '../components/property/FilterSidebar';
import PropertyGrid from '../components/property/PropertyGrid';
import VisitRequestModal from '../components/property/VisitRequestModal';
import { mockProperties } from '../data/mockProperties';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useDebounce } from '../hooks/useDebounce';

const ITEMS_PER_PAGE = 20;

export default function PropertyBrowsing() {
  const [properties, setProperties] = useState(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState(mockProperties);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Persistent state
  const [shortlistedIds, setShortlistedIds] = useLocalStorage('shortlistedProperties', []);
  const [comparisonIds, setComparisonIds] = useLocalStorage('comparisonProperties', []);
  
  // Search and filter state
  const [searchFilters, setSearchFilters] = useState({
    location: '',
    minBudget: null,
    maxBudget: null,
    moveInDate: null,
  });
  
  const [filters, setFilters] = useState({
    propertyTypes: [],
    bhkTypes: [],
    furnishingTypes: [],
    amenities: [],
    sortBy: 'newest',
  });

  // Visit request modal
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  // Debounce filters for performance
  const debouncedFilters = useDebounce(filters, 300);

  // Apply filters and search
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      let filtered = [...properties];

      // Apply search filters
      if (searchFilters.location) {
        filtered = filtered.filter((property) =>
          property.location.toLowerCase().includes(searchFilters.location.toLowerCase())
        );
      }

      if (searchFilters.minBudget) {
        filtered = filtered.filter((property) => property.rent >= searchFilters.minBudget);
      }

      if (searchFilters.maxBudget) {
        filtered = filtered.filter((property) => property.rent <= searchFilters.maxBudget);
      }

      if (searchFilters.moveInDate) {
        filtered = filtered.filter(
          (property) => new Date(property.availableFrom) <= new Date(searchFilters.moveInDate)
        );
      }

      // Apply advanced filters
      if (debouncedFilters.propertyTypes.length > 0) {
        filtered = filtered.filter((property) =>
          debouncedFilters.propertyTypes.includes(property.propertyType)
        );
      }

      if (debouncedFilters.bhkTypes.length > 0) {
        filtered = filtered.filter((property) =>
          debouncedFilters.bhkTypes.includes(property.bhk)
        );
      }

      if (debouncedFilters.furnishingTypes.length > 0) {
        filtered = filtered.filter((property) =>
          debouncedFilters.furnishingTypes.includes(property.furnishingType)
        );
      }

      if (debouncedFilters.amenities.length > 0) {
        filtered = filtered.filter((property) =>
          debouncedFilters.amenities.every((amenity) => property.amenities.includes(amenity))
        );
      }

      // Apply sorting
      switch (debouncedFilters.sortBy) {
        case 'price-low-high':
          filtered.sort((a, b) => a.rent - b.rent);
          break;
        case 'price-high-low':
          filtered.sort((a, b) => b.rent - a.rent);
          break;
        case 'available-soonest':
          filtered.sort((a, b) => new Date(a.availableFrom) - new Date(b.availableFrom));
          break;
        case 'newest':
        default:
          filtered.sort((a, b) => b.id - a.id);
          break;
      }

      setFilteredProperties(filtered);
      setCurrentPage(1);
      setIsLoading(false);
    }, 300);
  }, [searchFilters, debouncedFilters, properties]);

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Handlers
  const handleSearch = (newSearchFilters) => {
    setSearchFilters(newSearchFilters);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleToggleShortlist = (propertyId) => {
    setShortlistedIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handleRequestVisit = (property) => {
    setSelectedProperty(property);
    setIsVisitModalOpen(true);
  };

  const handleAddToCompare = (propertyId) => {
    if (comparisonIds.includes(propertyId)) {
      return;
    }

    if (comparisonIds.length >= 3) {
      alert('You can compare up to 3 properties at a time');
      return;
    }

    setComparisonIds((prev) => [...prev, propertyId]);
  };

  const handleRemoveFromCompare = (propertyId) => {
    setComparisonIds((prev) => prev.filter((id) => id !== propertyId));
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Search Bar */}
      <HeroSearchBar onSearch={handleSearch} initialFilters={searchFilters} />

      {/* Main Content */}
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6 lg:gap-8">
          {/* Filter Sidebar - Desktop */}
          <div className="hidden md:block flex-shrink-0">
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              isOpen={false}
              onToggle={() => {}}
            />
          </div>

          {/* Filter Sidebar - Mobile */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            isOpen={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          />

          {/* Property Grid */}
          <div className="flex-1 min-w-0">
            {/* Mobile Filter Toggle */}
            <div className="md:hidden mb-6">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="w-full flex items-center justify-center gap-2 bg-white py-3 px-4 rounded-lg shadow-md border-2 border-blue-600 hover:bg-blue-50 transition-colors min-h-[44px]"
              >
                <SlidersHorizontal className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-blue-600">Filters</span>
                {(filters.propertyTypes?.length || 0) +
                  (filters.bhkTypes?.length || 0) +
                  (filters.furnishingTypes?.length || 0) +
                  (filters.amenities?.length || 0) >
                  0 && (
                  <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    {(filters.propertyTypes?.length || 0) +
                      (filters.bhkTypes?.length || 0) +
                      (filters.furnishingTypes?.length || 0) +
                      (filters.amenities?.length || 0)}
                  </span>
                )}
              </button>
            </div>

            {/* Results Count */}
            <div className="mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <p className="text-gray-700">
                Showing <span className="font-bold text-blue-600 text-lg">{filteredProperties.length}</span>{' '}
                {filteredProperties.length === 1 ? 'property' : 'properties'}
              </p>
            </div>

            {/* Property Grid */}
            <PropertyGrid
              properties={paginatedProperties}
              isLoading={isLoading}
              shortlistedIds={shortlistedIds}
              onToggleShortlist={handleToggleShortlist}
              onRequestVisit={handleRequestVisit}
              onAddToCompare={handleAddToCompare}
              comparisonIds={comparisonIds}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>

      {/* Floating Shortlist Button */}
      <Link
        to="/shortlist"
        className="fixed top-24 right-8 z-40 bg-white rounded-full shadow-2xl p-4 hover:bg-red-50 transition-colors border-2 border-red-500 min-w-[60px] min-h-[60px] flex items-center justify-center"
      >
        <Heart className={`w-6 h-6 ${shortlistedIds.length > 0 ? 'fill-red-500 text-red-500' : 'text-red-500'}`} />
        {shortlistedIds.length > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {shortlistedIds.length}
          </span>
        )}
      </Link>

      {/* Floating Compare Button */}
      <AnimatePresence>
        {comparisonIds.length >= 2 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 right-8 z-40"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-4 border-2 border-blue-600">
              <div className="flex items-center gap-3 mb-3">
                <GitCompare className="w-5 h-5 text-blue-600" />
                <span className="font-semibold text-gray-900">
                  {comparisonIds.length} properties selected
                </span>
              </div>
              <div className="flex gap-2 mb-3">
                {comparisonIds.map((id) => {
                  const property = properties.find((p) => p.id === id);
                  return (
                    <div key={id} className="relative">
                      <img
                        src={property?.images[0]}
                        alt={property?.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => handleRemoveFromCompare(id)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        aria-label="Remove from comparison"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
              <Link
                to="/compare"
                className="block w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center min-h-[44px] flex items-center justify-center"
              >
                Compare Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visit Request Modal */}
      <VisitRequestModal
        property={selectedProperty}
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
      />
    </div>
  );
}
