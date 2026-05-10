import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Heart } from 'lucide-react';
import { mockProperties } from '../data/mockProperties';
import { useLocalStorage } from '../hooks/useLocalStorage';
import PropertyCard from '../components/property/PropertyCard';
import VisitRequestModal from '../components/property/VisitRequestModal';

export default function Shortlist() {
  const navigate = useNavigate();
  const [shortlistedIds, setShortlistedIds] = useLocalStorage('shortlistedProperties', []);
  const [comparisonIds, setComparisonIds] = useLocalStorage('comparisonProperties', []);
  const [properties, setProperties] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  useEffect(() => {
    const shortlistedProperties = mockProperties.filter((p) =>
      shortlistedIds.includes(p.id)
    );
    setProperties(shortlistedProperties);
  }, [shortlistedIds]);

  const handleToggleShortlist = (propertyId) => {
    setShortlistedIds((prev) => prev.filter((id) => id !== propertyId));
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

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={() => navigate({ to: '/properties' })}
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Shortlist</h1>
              <p className="text-gray-600">
                {properties.length} {properties.length === 1 ? 'Property' : 'Properties'} saved
              </p>
            </div>
          </div>
        </div>

        {properties.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 px-4"
          >
            <div className="bg-gray-100 p-8 rounded-full mb-6">
              <Heart className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Shortlisted Properties</h3>
            <p className="text-gray-600 text-center max-w-md mb-6">
              Start adding properties to your shortlist by clicking the heart icon on property cards.
            </p>
            <Link
              to="/properties"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium min-h-[44px] flex items-center"
            >
              Browse Properties
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <PropertyCard
                  property={property}
                  isShortlisted={true}
                  onToggleShortlist={handleToggleShortlist}
                  onRequestVisit={handleRequestVisit}
                  onAddToCompare={handleAddToCompare}
                  isInComparison={comparisonIds.includes(property.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Visit Request Modal */}
      <VisitRequestModal
        property={selectedProperty}
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
      />
    </div>
  );
}
