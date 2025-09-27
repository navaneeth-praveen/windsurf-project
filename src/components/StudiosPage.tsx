import React from 'react';
import { MapPin, Users, Star } from 'lucide-react';
import { mockStudios, mockArtists } from '../data/mockData';

export const StudiosPage: React.FC = () => {
  const studiosWithArtists = mockStudios.map(studio => {
    const studioArtists = mockArtists.filter(artist => artist.studioId === studio.id);
    return {
      ...studio,
      artists: studioArtists,
      averageRating: studioArtists.length > 0 
        ? studioArtists.reduce((sum, artist) => sum + artist.rating, 0) / studioArtists.length 
        : 0
    };
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tattoo Studios</h1>
        <p className="text-gray-600">Discover professional tattoo studios in your area</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studiosWithArtists.map((studio) => (
          <div key={studio.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-200">
            <div className="h-48 bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center">
              <div className="text-center text-white">
                <h3 className="text-xl font-bold mb-2">{studio.name}</h3>
                <p className="text-gray-300">{studio.location}</p>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <MapPin size={14} className="mr-1" />
                    <span>{studio.address}</span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {studio.artists.length} artist{studio.artists.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                    
                    {studio.averageRating > 0 && (
                      <div className="flex items-center gap-1">
                        <Star className="text-yellow-500" size={16} fill="currentColor" />
                        <span className="text-sm font-medium text-gray-700">
                          {studio.averageRating.toFixed(1)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Artists</h4>
                <div className="space-y-1">
                  {studio.artists.slice(0, 3).map((artist) => (
                    <div key={artist.id} className="text-sm text-gray-600">
                      • {artist.name} - {artist.specialties.slice(0, 2).join(', ')}
                    </div>
                  ))}
                  {studio.artists.length > 3 && (
                    <div className="text-sm text-gray-500">
                      +{studio.artists.length - 3} more artist{studio.artists.length - 3 !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>
              </div>

              <button className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                View Studio Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};