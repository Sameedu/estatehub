import React, { useState } from 'react';
import { MapPin, Bed, Maximize, X, Phone, Mail } from 'lucide-react';
import { Property } from '../lib/supabase';

interface PropertyCardProps {
  property: Property;
  onClick?: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onClick }) => {
  const [showModal, setShowModal] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowModal(true);
    if (onClick) onClick();
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group">
        <div className="relative h-48 overflow-hidden">
          <img
            src={property.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop'}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3 bg-white dark:bg-gray-900 px-3 py-1 rounded-full">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">
              {property.type}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
            {property.title}
          </h3>

          <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span className="text-sm">{property.location}, {property.city}</span>
          </div>

          <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
            {property.rooms > 0 && (
              <div className="flex items-center">
                <Bed className="h-4 w-4 mr-1" />
                <span>{property.rooms} Beds</span>
              </div>
            )}
            <div className="flex items-center">
              <Maximize className="h-4 w-4 mr-1" />
              <span>{property.size}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Price</p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                {formatPrice(property.price)}
              </p>
            </div>
            <button 
              onClick={handleViewDetails}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img
                src={property.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop'}
                alt={property.title}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              </button>
              <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-900 px-4 py-2 rounded-full">
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase">
                  {property.type}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {property.title}
              </h2>

              <div className="flex items-center text-gray-600 dark:text-gray-400 mb-6">
                <MapPin className="h-5 w-5 mr-2" />
                <span>{property.location}, {property.city}</span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Price</p>
                  <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    {formatPrice(property.price)}
                  </p>
                </div>
                {property.rooms > 0 && (
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Bedrooms</p>
                    <div className="flex items-center">
                      <Bed className="h-5 w-5 mr-2 text-gray-700 dark:text-gray-300" />
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{property.rooms}</p>
                    </div>
                  </div>
                )}
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Size</p>
                  <div className="flex items-center">
                    <Maximize className="h-5 w-5 mr-2 text-gray-700 dark:text-gray-300" />
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{property.size}</p>
                  </div>
                </div>
              </div>

              {property.description && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {property.description}
                  </p>
                </div>
              )}

              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Interested?</h3>
                <div className="flex space-x-3">
                  <button className="flex-1 flex items-center justify-center space-x-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                    <Phone className="h-5 w-5" />
                    <span>Call Now</span>
                  </button>
                  <button className="flex-1 flex items-center justify-center space-x-2 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-lg font-medium transition-colors">
                    <Mail className="h-5 w-5" />
                    <span>Email</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};