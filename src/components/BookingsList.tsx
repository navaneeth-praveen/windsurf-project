import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, MapPin, FileText, CheckCircle, X, AlertCircle } from 'lucide-react';
import { Booking } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { mockBookings, mockArtists, mockStudios } from '../data/mockData';

export const BookingsList: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (user) {
      // Filter bookings for current user and attach artist data
      const userBookings = mockBookings
        .filter(booking => booking.userId === user.id)
        .map(booking => {
          const artist = mockArtists.find(a => a.id === booking.artistId);
          const studio = artist ? mockStudios.find(s => s.id === artist.studioId) : undefined;
          return {
            ...booking,
            artist: artist ? { ...artist, studio } : undefined
          };
        });
      setBookings(userBookings);
    }
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600 bg-green-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle size={16} />;
      case 'pending':
        return <AlertCircle size={16} />;
      case 'cancelled':
        return <X size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600">Please log in to view your bookings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
        <p className="text-gray-600">Manage your tattoo appointments</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
          <p className="text-gray-600 mb-4">
            You haven't made any appointment requests yet. Browse our artists to get started!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">
                        {booking.artist?.name || 'Unknown Artist'}
                      </h3>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                        <span className="capitalize">{booking.status}</span>
                      </div>
                    </div>
                    
                    {booking.artist?.studio && (
                      <div className="flex items-center text-gray-600 mb-3">
                        <MapPin size={16} className="mr-1" />
                        <span>{booking.artist.studio.name} • {booking.artist.studio.location}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-gray-700">
                        <Calendar size={16} className="mr-2 text-red-500" />
                        <span className="font-medium">{formatDate(booking.appointmentTime)}</span>
                      </div>
                      <div className="flex items-center text-gray-700">
                        <Clock size={16} className="mr-2 text-red-500" />
                        <span className="font-medium">{formatTime(booking.appointmentTime)}</span>
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="flex items-start gap-2 text-gray-600">
                        <FileText size={16} className="mt-0.5 text-gray-400" />
                        <div>
                          <span className="font-medium text-gray-700">Notes:</span>
                          <p className="mt-1">{booking.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {booking.status === 'pending' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mt-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Pending Confirmation:</strong> The artist will review your request and contact you to confirm availability.
                    </p>
                  </div>
                )}

                {booking.status === 'confirmed' && (
                  <div className="bg-green-50 border border-green-200 rounded-md p-3 mt-4">
                    <p className="text-sm text-green-800">
                      <strong>Confirmed:</strong> Your appointment is confirmed. The artist will contact you with any additional details.
                    </p>
                  </div>
                )}

                {booking.status === 'cancelled' && (
                  <div className="bg-red-50 border border-red-200 rounded-md p-3 mt-4">
                    <p className="text-sm text-red-800">
                      <strong>Cancelled:</strong> This appointment has been cancelled. Please contact the artist for more information.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};