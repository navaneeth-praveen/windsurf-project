import React from 'react';
import { MapPin, Star, CheckCircle, Eye } from 'lucide-react';
import { Artist, Studio } from '../types';

interface ArtistCardProps {
  artist: Artist;
  studio: Studio;
  onViewProfile: (artistId: string) => void;
}

export const ArtistCard: React.FC<ArtistCardProps> = ({ artist, studio, onViewProfile }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-gray-900">{artist.name}</h3>
              {artist.verified && (
                <CheckCircle className="text-green-500" size={20} />
              )}
            </div>
            <div className="flex items-center text-gray-600 text-sm mb-2">
              <MapPin size={14} className="mr-1" />
              <span>{studio.name} • {studio.location}</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <Star className="text-yellow-500" size={16} fill="currentColor" />
              <span className="text-sm font-medium text-gray-700">{artist.rating}</span>
              <span className="text-sm text-gray-500">({artist.reviewCount} reviews)</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {artist.specialties.map((specialty, index) => (
              <span
                key={index}
                className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{artist.bio}</p>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            <span className="font-medium">{artist.experience}</span> experience
          </div>
          <button
            onClick={() => onViewProfile(artist.id)}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
          >
            <Eye size={16} />
            <span>View Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};