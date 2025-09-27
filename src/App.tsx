import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { ArtistCard } from './components/ArtistCard';
import { ArtistProfile } from './components/ArtistProfile';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { BookingsList } from './components/BookingsList';
import { StudiosPage } from './components/StudiosPage';
import { MessagesPage } from './components/MessagesPage';
import { AuthProvider } from './contexts/AuthContext';
import { mockArtists, mockStudios, mockPortfolio } from './data/mockData';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);

  // Debug: Log current page
  console.log('Current page:', currentPage);

  const handleViewProfile = (artistId: string) => {
    setSelectedArtist(artistId);
    setCurrentPage('profile');
  };

  const handleBackToHome = () => {
    setSelectedArtist(null);
    setCurrentPage('landing');
  };

  const renderContent = () => {
    if (currentPage === 'profile' && selectedArtist) {
      const artist = mockArtists.find(a => a.id === selectedArtist);
      const studio = artist ? mockStudios.find(s => s.id === artist.studioId) : null;
      const portfolio = mockPortfolio.filter(p => p.artistId === selectedArtist);
      
      if (artist && studio) {
        return (
          <ArtistProfile
            artist={artist}
            studio={studio}
            portfolio={portfolio}
            onBack={handleBackToHome}
          />
        );
      }
    }

    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage 
            onGetStarted={() => setCurrentPage('home')}
            onLogin={() => setCurrentPage('login')}
          />
        );
      
      case 'login':
        return (
          <LoginForm onSwitchToRegister={() => setCurrentPage('register')} />
        );
      
      case 'register':
        return (
          <RegisterForm onSwitchToLogin={() => setCurrentPage('login')} />
        );
      
      case 'bookings':
        return <BookingsList />;
      
      case 'studios':
        return <StudiosPage />;
      
      case 'messages':
        return <MessagesPage />;
      
      case 'home':
      default:
        return (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Discover Amazing Tattoo Artists
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Connect with verified tattoo artists, browse their portfolios, and book your next masterpiece
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockArtists.map((artist) => {
                const studio = mockStudios.find(s => s.id === artist.studioId);
                if (!studio) return null;
                
                return (
                  <ArtistCard
                    key={artist.id}
                    artist={artist}
                    studio={studio}
                    onViewProfile={handleViewProfile}
                  />
                );
              })}
            </div>
          </div>
        );
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        {currentPage !== 'landing' && (
          <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
        )}
        {renderContent() || <div className="p-8 text-center">Loading...</div>}
      </div>
    </AuthProvider>
  );
}

export default App;