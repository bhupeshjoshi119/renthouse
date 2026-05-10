import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, X, Check, XIcon as XMark, Heart } from 'lucide-react';
import { mockProperties } from '../data/mockProperties';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function PropertyComparison() {
  const navigate = useNavigate();
  const [comparisonIds, setComparisonIds] = useLocalStorage('comparisonProperties', []);
  const [properties, setProperties] = useState([]);
  const [shortlistedIds, setShortlistedIds] = useLocalStorage('shortlistedProperties', []);

  useEffect(() => {
    const comparisonProperties = mockProperties.filter((p) =>
      comparisonIds.includes(p.id)
    );
    setProperties(comparisonProperties);
  }, [comparisonIds]);

  const handleRemove = (propertyId) => {
    setComparisonIds((prev) => prev.filter((id) => id !== propertyId));
  };

  const handleToggleShortlist = (propertyId) => {
    setShortlistedIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  };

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

  // Find differences
  const getDifferenceClass = (values, currentValue) => {
    const numericValues = values.filter((v) => typeof v === 'number');
    if (numericValues.length === 0) return '';

    const min = Math.min(...numericValues);
    const max = Math.max(...numericValues);

    if (currentValue === min && min !== max) return 'bg-green-50 border-green-200';
    if (currentValue === max && min !== max) return 'bg-red-50 border-red-200';
    return '';
  };

  if (properties.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate({ to: '/properties' })}
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Browse</span>
          </button>
        </div>

        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="bg-gray-100 p-8 rounded-full mb-6">
            <XMark className="w-16 h-16 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Properties to Compare</h2>
          <p className="text-gray-600 text-center max-w-md mb-6">
            Add at least 2 properties to your comparison list to see them side-by-side.
          </p>
          <Link
            to="/properties"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium min-h-[44px] flex items-center"
          >
            Browse Properties
          </Link>
        </div>
      </div>
    );
  }

  const ComparisonRow = ({ label, values, highlight = false }) => (
    <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200">
      <div className="bg-gray-50 p-4 font-semibold text-gray-900 border-r border-gray-200">
        {label}
      </div>
      {values.map((value, index) => (
        <div
          key={index}
          className={`p-4 ${
            highlight ? getDifferenceClass(values, value) : ''
          } border-r border-gray-200 last:border-r-0`}
        >
          {value}
        </div>
      ))}
      {/* Empty cells for missing properties */}
      {[...Array(3 - values.length)].map((_, index) => (
        <div key={`empty-${index}`} className="p-4 bg-gray-50 border-r border-gray-200 last:border-r-0" />
      ))}
    </div>
  );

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
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Compare Properties</h1>
            <p className="text-gray-600">
              Comparing {properties.length} {properties.length === 1 ? 'property' : 'properties'}
            </p>
          </div>
        </div>

        {/* Desktop View - Table */}
        <div className="hidden md:block bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Property Images and Basic Info */}
          <div className="grid grid-cols-4 border-b border-gray-200">
            <div className="bg-gray-50 p-4 border-r border-gray-200" />
            {properties.map((property) => (
              <div key={property.id} className="relative border-r border-gray-200 last:border-r-0">
                <button
                  onClick={() => handleRemove(property.id)}
                  className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-red-50 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Remove from comparison"
                >
                  <X className="w-4 h-4 text-red-500" />
                </button>
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <Link
                    to="/property/$propertyId"
                    params={{ propertyId: property.id.toString() }}
                    className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 block mb-2"
                  >
                    {property.title}
                  </Link>
                  <button
                    onClick={() => handleToggleShortlist(property.id)}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-500 transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        shortlistedIds.includes(property.id) ? 'fill-red-500 text-red-500' : ''
                      }`}
                    />
                    {shortlistedIds.includes(property.id) ? 'Shortlisted' : 'Add to Shortlist'}
                  </button>
                </div>
              </div>
            ))}
            {/* Empty cells */}
            {[...Array(3 - properties.length)].map((_, index) => (
              <div key={`empty-header-${index}`} className="bg-gray-50 border-r border-gray-200 last:border-r-0" />
            ))}
          </div>

          {/* Comparison Rows */}
          <ComparisonRow
            label="Monthly Rent"
            values={properties.map((p) => formatCurrency(p.rent))}
            highlight={true}
          />
          <ComparisonRow
            label="Deposit"
            values={properties.map((p) => formatCurrency(p.deposit))}
            highlight={true}
          />
          <ComparisonRow
            label="Configuration"
            values={properties.map((p) => p.bhk)}
          />
          <ComparisonRow
            label="Area"
            values={properties.map((p) => `${p.sqft} sqft`)}
            highlight={true}
          />
          <ComparisonRow
            label="Property Type"
            values={properties.map((p) => p.propertyType)}
          />
          <ComparisonRow
            label="Furnishing"
            values={properties.map((p) => p.furnishingType)}
          />
          <ComparisonRow
            label="Location"
            values={properties.map((p) => p.location)}
          />
          <ComparisonRow
            label="Available From"
            values={properties.map((p) => formatDate(p.availableFrom))}
          />

          {/* Amenities Comparison */}
          <div className="grid grid-cols-4 border-b border-gray-200">
            <div className="bg-gray-50 p-4 font-semibold text-gray-900 border-r border-gray-200">
              Amenities
            </div>
            {properties.map((property) => (
              <div key={property.id} className="p-4 border-r border-gray-200 last:border-r-0">
                <div className="space-y-2">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {[...Array(3 - properties.length)].map((_, index) => (
              <div key={`empty-amenities-${index}`} className="bg-gray-50 border-r border-gray-200 last:border-r-0" />
            ))}
          </div>

          {/* Rules Comparison */}
          <div className="grid grid-cols-4">
            <div className="bg-gray-50 p-4 font-semibold text-gray-900 border-r border-gray-200">
              Property Rules
            </div>
            {properties.map((property) => (
              <div key={property.id} className="p-4 border-r border-gray-200 last:border-r-0">
                <div className="space-y-2">
                  {property.rules.map((rule) => (
                    <div key={rule} className="flex items-center gap-2 text-sm">
                      <XMark className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span className="text-gray-700">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {[...Array(3 - properties.length)].map((_, index) => (
              <div key={`empty-rules-${index}`} className="bg-gray-50 border-r border-gray-200 last:border-r-0" />
            ))}
          </div>
        </div>

        {/* Mobile View - Cards */}
        <div className="md:hidden space-y-6">
          {properties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="relative">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => handleRemove(property.id)}
                  className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-lg hover:bg-red-50 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Remove from comparison"
                >
                  <X className="w-4 h-4 text-red-500" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <Link
                  to="/property/$propertyId"
                  params={{ propertyId: property.id.toString() }}
                  className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors block"
                >
                  {property.title}
                </Link>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Monthly Rent</p>
                    <p className="text-lg font-bold text-gray-900">{formatCurrency(property.rent)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Deposit</p>
                    <p className="text-lg font-bold text-gray-900">{formatCurrency(property.deposit)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Configuration</p>
                    <p className="font-semibold text-gray-900">{property.bhk}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Area</p>
                    <p className="font-semibold text-gray-900">{property.sqft} sqft</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleToggleShortlist(property.id)}
                  className="w-full flex items-center justify-center gap-2 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors min-h-[44px]"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      shortlistedIds.includes(property.id) ? 'fill-red-500 text-red-500' : ''
                    }`}
                  />
                  {shortlistedIds.includes(property.id) ? 'Shortlisted' : 'Add to Shortlist'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
