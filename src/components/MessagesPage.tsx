import React, { useState } from 'react';
import { ChatList } from './ChatList';
import { ChatInterface } from './ChatInterface';

export const MessagesPage: React.FC = () => {
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);

  const handleSelectChat = (artistId: string) => {
    setSelectedArtistId(artistId);
  };

  const handleBackToList = () => {
    setSelectedArtistId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{ height: '80vh' }}>
        <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
          <div className={`lg:col-span-1 ${selectedArtistId ? 'hidden lg:block' : ''}`}>
            <ChatList onSelectChat={handleSelectChat} />
          </div>
        
          <div className={`lg:col-span-2 border-l border-gray-200 ${!selectedArtistId ? 'hidden lg:block' : ''}`}>
            {selectedArtistId ? (
              <ChatInterface 
                artistId={selectedArtistId} 
                onBack={handleBackToList}
              />
            ) : (
              <div className="h-full flex items-center justify-center bg-gray-50">
                <div className="text-center text-gray-500 max-w-sm">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-3">IREZUMI Chat</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Select a chat to start messaging with tattoo artists. 
                    Discuss your ideas, ask questions, and plan your next masterpiece.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};