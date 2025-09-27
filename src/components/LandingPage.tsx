import React from 'react';
import { ArrowRight, Star, Shield, Calendar, MessageCircle, Users, MapPin } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wider">
              <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                IREZUMI
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
              刺青 - The Art of Japanese Tattooing
            </p>
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover master tattoo artists, explore their portfolios, and connect with verified professionals 
              who honor the ancient traditions of body art.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Discover Artists
                <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
              </button>
              <button
                onClick={onLogin}
                className="border-2 border-gray-600 hover:border-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:bg-red-500/10"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose IREZUMI?</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Connect with verified artists, explore stunning portfolios, and book your next masterpiece with confidence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
              <div className="bg-red-600/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors duration-300">
                <Shield className="text-red-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Verified Artists</h3>
              <p className="text-gray-400 leading-relaxed">
                All artists are thoroughly verified for their skills, professionalism, and adherence to safety standards.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
              <div className="bg-red-600/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors duration-300">
                <Star className="text-red-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Premium Portfolios</h3>
              <p className="text-gray-400 leading-relaxed">
                Browse high-quality portfolio galleries showcasing each artist's unique style and expertise.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
              <div className="bg-red-600/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors duration-300">
                <Calendar className="text-red-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Easy Booking</h3>
              <p className="text-gray-400 leading-relaxed">
                Schedule consultations and appointments directly through our platform with instant confirmation.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
              <div className="bg-red-600/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors duration-300">
                <MessageCircle className="text-red-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Direct Messaging</h3>
              <p className="text-gray-400 leading-relaxed">
                Communicate directly with artists to discuss your vision and collaborate on custom designs.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
              <div className="bg-red-600/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors duration-300">
                <MapPin className="text-red-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Studio Locations</h3>
              <p className="text-gray-400 leading-relaxed">
                Find artists and studios in your area with detailed location information and reviews.
              </p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 group">
              <div className="bg-red-600/20 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-colors duration-300">
                <Users className="text-red-400" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Community</h3>
              <p className="text-gray-400 leading-relaxed">
                Join a community of tattoo enthusiasts and connect with like-minded individuals.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-red-600/10 border-y border-red-500/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-red-400 mb-2">500+</div>
              <div className="text-gray-400">Verified Artists</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-red-400 mb-2">50+</div>
              <div className="text-gray-400">Premium Studios</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-red-400 mb-2">10K+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-red-400 mb-2">4.9</div>
              <div className="text-gray-400">Average Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Find Your Perfect Artist?
          </h2>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Join thousands of satisfied clients who found their ideal tattoo artist through IREZUMI. 
            Start your journey today and bring your vision to life.
          </p>
          <button
            onClick={onGetStarted}
            className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-12 py-4 rounded-lg text-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 mx-auto"
          >
            Start Your Journey
            <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={24} />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 tracking-wider">IREZUMI</h3>
            <p className="text-gray-400 mb-6">Connecting artists and clients through the art of tattooing</p>
            <div className="text-sm text-gray-500">
              © 2024 IREZUMI. All rights reserved. | 刺青 - Traditional Japanese Tattoo Art
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};