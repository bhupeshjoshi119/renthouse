import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link, useNavigate } from '@tanstack/react-router';
import {
  ArrowLeft,
  Heart,
  MapPin,
  Home,
  Calendar,
  GitCompare,
  ChevronLeft,
  ChevronRight,
  Check,
  X as XIcon,
  AlertCircle,
} from 'lucide-react';
import { mockProperties } from '../data/mockProperties';
import { useLocalStorage } from '../hooks/useLocalStorage';
import VisitRequestModal from '../components/property/VisitRequestModal';
import TicketSubmissionModal from '../components/property/TicketSubmissionModal';

export default function PropertyDetail() {
  const { propertyId } = useParams({ from: '/property/$propertyId' });
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [shortlistedIds, setShortlistedIds] = useLocalStorage('shortlistedProperties', []);
  const [comparisonIds, setComparisonIds] = useLocalStorage('comparisonProperties', []);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);

  useEffect(() => {
    const foundProperty = mockProperties.find((p) => p.id === parseInt(propertyId));
    setProperty(foundProperty);
  }, [propertyId]);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h2>
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  const isShortlisted = shortlistedIds.includes(property.id);
  const isInComparison = comparisonIds.includes(property.id);

  const handleToggleShortlist = () => {
    setShortlistedIds((prev) =>
      prev.includes(property.id)
        ? prev.filter((id) => id !== property.id)
        : [...prev, property.id]
    );
  };

  const handleAddToCompare = () => {
    if (comparisonIds.includes(property.id)) {
      setComparisonIds((prev) => prev.filter((id) => id !== property.id));
      return;
    }

    if (comparisonIds.length >= 3) {
      alert('You can compare up to 3 properties at a time');
      return;
    }

    setComparisonIds((prev) => [...prev, property.id]);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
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
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <button
          onClick={() => navigate({ to: '/properties' })}
          className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Browse</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="relative h-96 md:h-[500px] bg-gray-200">
                <img
                  src={property.images[currentImageIndex]}
                  alt={`${property.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Navigation Arrows */}
                {property.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 p-3 rounded-full hover:bg-opacity-100 transition-all shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 p-3 rounded-full hover:bg-opacity-100 transition-all shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {property.images.length > 1 && (
                <div className="p-4 flex gap-2 overflow-x-auto">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        currentImageIndex === index
                          ? 'border-blue-600 scale-105'
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Property Description */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{property.title}</h1>
              
              <div className="flex items-center gap-2 text-gray-600 mb-6">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">{property.location}</span>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">{property.description}</p>

              {/* Property Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <Home className="w-6 h-6 text-blue-600 mb-2" />
                  <p className="text-sm text-gray-600">Configuration</p>
                  <p className="text-lg font-bold text-gray-900">{property.bhk}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Area</p>
                  <p className="text-lg font-bold text-gray-900">{property.sqft} sqft</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Type</p>
                  <p className="text-lg font-bold text-gray-900">{property.propertyType}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Furnishing</p>
                  <p className="text-lg font-bold text-gray-900">{property.furnishingType}</p>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg"
                    >
                      <Check className="w-4 h-4" />
                      <span className="text-sm font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Property Rules */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Property Rules</h2>
              <div className="space-y-2">
                {property.rules.map((rule) => (
                  <div key={rule} className="flex items-center gap-2 text-gray-700">
                    <XIcon className="w-4 h-4 text-red-500" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Pricing and Actions */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
              {/* Pricing */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    {formatCurrency(property.rent)}
                  </span>
                  <span className="text-gray-600">/month</span>
                </div>
                <p className="text-gray-600">
                  Deposit: <span className="font-semibold">{formatCurrency(property.deposit)}</span>
                </p>
              </div>

              {/* Availability */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-2 text-gray-700">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Available from</p>
                    <p className="font-semibold">{formatDate(property.availableFrom)}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsVisitModalOpen(true)}
                  className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg min-h-[44px]"
                >
                  Request Visit
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleToggleShortlist}
                  className={`w-full py-3 px-6 rounded-lg border-2 transition-colors font-medium flex items-center justify-center gap-2 min-h-[44px] ${
                    isShortlisted
                      ? 'bg-red-50 border-red-500 text-red-700'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isShortlisted ? 'fill-red-500' : ''}`}
                  />
                  {isShortlisted ? 'Remove from Shortlist' : 'Add to Shortlist'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCompare}
                  disabled={!isInComparison && comparisonIds.length >= 3}
                  className={`w-full py-3 px-6 rounded-lg border-2 transition-colors font-medium flex items-center justify-center gap-2 min-h-[44px] ${
                    isInComparison
                      ? 'bg-blue-50 border-blue-500 text-blue-700'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  <GitCompare className="w-5 h-5" />
                  {isInComparison ? 'Remove from Compare' : 'Add to Compare'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsTicketModalOpen(true)}
                  className="w-full py-3 px-6 rounded-lg border-2 border-orange-300 text-orange-700 hover:bg-orange-50 transition-colors font-medium flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <AlertCircle className="w-5 h-5" />
                  Report Issue
                </motion.button>
              </div>

              {/* Contact Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  Need help? Contact us at{' '}
                  <a href="tel:+911234567890" className="text-blue-600 hover:underline">
                    +91 123 456 7890
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visit Request Modal */}
      <VisitRequestModal
        property={property}
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
      />

      {/* Ticket Submission Modal */}
      <TicketSubmissionModal
        propertyId={property.id}
        propertyTitle={property.title}
        isOpen={isTicketModalOpen}
        onClose={() => setIsTicketModalOpen(false)}
      />
    </div>
  );
}
