import { motion } from 'framer-motion';
import { Heart, MapPin, Calendar, Home, GitCompare } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';

export default function PropertyCard({
  property,
  isShortlisted,
  onToggleShortlist,
  onRequestVisit,
  onAddToCompare,
  isInComparison,
}) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
      className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 group"
    >
      {/* Property Image */}
      <Link
        to="/property/$propertyId"
        params={{ propertyId: property.id.toString() }}
        className="block relative h-56 overflow-hidden bg-gray-200"
      >
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}
        <img
          src={property.images[0]}
          alt={property.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
        {/* Property Type Badge */}
        <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-md">
          {property.propertyType}
        </div>

        {/* Shortlist Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.preventDefault();
            onToggleShortlist(property.id);
          }}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label={isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isShortlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </motion.button>
      </Link>

      {/* Property Details */}
      <div className="p-5">
        <Link
          to="/property/$propertyId"
          params={{ propertyId: property.id.toString() }}
          className="block"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
            {property.title}
          </h3>
        </Link>

        {/* Location */}
        <div className="flex items-center gap-2 text-gray-600 mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm line-clamp-1">{property.location}</span>
        </div>

        {/* BHK and Furnishing */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1 text-gray-700">
            <Home className="w-4 h-4" />
            <span className="text-sm font-medium">{property.bhk}</span>
          </div>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {property.furnishingType}
          </span>
        </div>

        {/* Rent and Deposit */}
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(property.rent)}
            </span>
            <span className="text-sm text-gray-500">/month</span>
          </div>
          <div className="text-sm text-gray-600 mt-1">
            Deposit: {formatCurrency(property.deposit)}
          </div>
        </div>

        {/* Available From */}
        <div className="flex items-center gap-2 text-gray-600 mb-4 pb-4 border-b border-gray-200">
          <Calendar className="w-4 h-4" />
          <span className="text-sm">Available from {formatDate(property.availableFrom)}</span>
        </div>

        {/* Amenities Preview */}
        <div className="flex flex-wrap gap-2 mb-4">
          {property.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
            >
              {amenity}
            </span>
          ))}
          {property.amenities.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              +{property.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onRequestVisit(property)}
            className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm min-h-[44px]"
          >
            Request Visit
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAddToCompare(property.id)}
            disabled={isInComparison}
            className={`p-2.5 rounded-lg border transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center ${
              isInComparison
                ? 'bg-blue-100 border-blue-300 text-blue-700'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
            aria-label="Add to comparison"
          >
            <GitCompare className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
