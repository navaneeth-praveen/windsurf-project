import React, { useState } from 'react';
import { ArrowLeft, MapPin, Star, CheckCircle, Calendar, MessageCircle } from 'lucide-react';
import { Artist, Studio, PortfolioImage } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { BookingForm } from './BookingForm';
import { ChatInterface } from './ChatInterface';

interface ArtistProfileProps {
  artist: Artist;
  studio: Studio;
  portfolio: PortfolioImage[];
  onBack: () => void;
}

export const ArtistProfile: React.FC<ArtistProfileProps> = ({
  artist,
  studio,
  portfolio,
  onBack
}) => {
  const { user } = useAuth();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

  const handleBookingSuccess = () => {
    setShowBooking(false);
    // In a real app, you might show a success message
    alert('Booking request submitted successfully!');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors duration-200"
      >
        <ArrowLeft size={20} />
        <span>Back to Artists</span>
      </button>

      {/* Artist Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{artist.name}</h1>
              {artist.verified && (
                <CheckCircle className="text-green-500" size={24} />
              )}
            </div>
            
            <div className="flex items-center text-gray-600 mb-3">
              <MapPin size={18} className="mr-2" />
              <span className="text-lg">{studio.name} • {studio.location}</span>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-500" size={20} fill="currentColor" />
                <span className="text-lg font-medium text-gray-700">{artist.rating}</span>
                <span className="text-gray-500">({artist.reviewCount} reviews)</span>
              </div>
              <div className="text-gray-500">
                <span className="font-medium">{artist.experience}</span> experience
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {artist.specialties.map((specialty, index) => (
                <span
                  key={index}
                  className="bg-red-100 text-red-800 px-3 py-1 rounded-full font-medium"
                >
                  {specialty}
                </span>
              ))}
            </div>

            <p className="text-gray-700 leading-relaxed">{artist.bio}</p>
          </div>

          <div className="flex flex-col gap-3 md:w-64">
            {user && !user.isArtist && (
              <button
                onClick={() => setShowBooking(true)}
                className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-md font-medium transition-colors duration-200"
              >
                <Calendar size={18} />
                <span>Book Appointment</span>
              </button>
            )}
            <button 
              onClick={() => setShowChat(true)}
              className="flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-md font-medium transition-colors duration-200"
            >
              <MessageCircle size={18} />
              <span>Message Artist</span>
            </button>
          </div>
        </div>
      </div>

      {/* Studio Information */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Studio Information</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">{studio.name}</h3>
            <p className="text-gray-600 mb-2">{studio.address}</p>
            <p className="text-gray-600">Location: {studio.location}</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center text-gray-500">
            Map placeholder - Integrate with Google Maps API
          </div>
        </div>
      </div>

      {/* Portfolio Gallery */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Portfolio</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((image) => (
            <div
              key={image.id}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(image.imageUrl)}
            >
              <div className="aspect-square overflow-hidden rounded-lg shadow-md group-hover:shadow-xl transition-shadow duration-300">
                <img
                  src={image.imageUrl}
                  alt={image.description}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-2">
                <p className="font-medium text-gray-900">{image.description}</p>
                <p className="text-sm text-gray-500">{image.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Portfolio piece"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <BookingForm
              artist={artist}
              onClose={() => setShowBooking(false)}
              onSuccess={handleBookingSuccess}
            />
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChat && user && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <ChatInterface
              artistId={artist.id}
              onBack={() => setShowChat(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};