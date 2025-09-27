import React, { useState, useEffect, useRef } from 'react';
import { Send, ArrowLeft, User, CheckCircle, MoreVertical, Smile } from 'lucide-react';
import { Message, Artist, User as UserType } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { mockMessages, mockArtists, mockUsers } from '../data/mockData';

interface ChatInterfaceProps {
  artistId: string;
  onBack: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ artistId, onBack }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [lastSeen, setLastSeen] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const artist = mockArtists.find(a => a.id === artistId);
  const otherUser = artist ? mockUsers.find(u => u.id === artistId) : null;

  useEffect(() => {
    if (user && artist) {
      // Load messages between current user and artist
      const conversation = mockMessages.filter(
        msg => 
          (msg.senderId === user.id && msg.receiverId === artistId) ||
          (msg.senderId === artistId && msg.receiverId === user.id)
      );
      setMessages(conversation);
      
      // Simulate last seen
      setLastSeen('last seen today at 2:30 PM');
    }
  }, [user, artistId, artist]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !user) return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      receiverId: artistId,
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      read: false
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate message delivery and read status
    setTimeout(() => {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === message.id ? { ...msg, read: true } : msg
        )
      );
    }, 1000);

    // Simulate artist typing and response
    setTimeout(() => {
      setIsTyping(true);
      setIsOnline(true);
    }, 1500);

    setTimeout(() => {
      setIsTyping(false);
      
      // Simulate artist response
      const responses = [
        "Thanks for reaching out! I'd love to work on that piece with you. 🎨",
        "That sounds like an amazing idea! When were you thinking of getting it done?",
        "I can definitely help you with that design. Let me sketch something up for you.",
        "Great choice! That style is one of my specialties. Let's discuss the details.",
        "I appreciate your interest! I have some availability next week if you'd like to schedule a consultation.",
        "Perfect! I've done similar work before. Check out my portfolio for reference.",
        "Absolutely! I'd be happy to create something custom for you. What's your budget range?",
        "Love the concept! How big are you thinking and where do you want it placed?"
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const artistResponse: Message = {
        id: `msg-${Date.now() + 1}`,
        senderId: artistId,
        receiverId: user.id,
        content: randomResponse,
        timestamp: new Date().toISOString(),
        read: false
      };
      
      setMessages(prev => [...prev, artistResponse]);
    }, 3000);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  };

  const getMessageStatus = (message: Message) => {
    if (message.senderId !== user?.id) return null;
    
    return (
      <div className="flex items-center gap-1 mt-1">
        <div className={`text-xs ${message.read ? 'text-blue-400' : 'text-gray-400'}`}>
          {message.read ? '✓✓' : '✓'}
        </div>
      </div>
    );
  };

  if (!user || !artist) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500">Unable to load chat</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-lg shadow-lg overflow-hidden">
      {/* WhatsApp-style Header */}
      <div className="bg-gray-50 border-b border-gray-200 p-3 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800 transition-colors duration-200 p-1"
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center relative">
          <User size={18} className="text-white" />
          {isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900 truncate">{artist.name}</h3>
            {artist.verified && (
              <CheckCircle className="text-green-500 flex-shrink-0" size={16} />
            )}
          </div>
          <p className="text-xs text-gray-500">
            {isTyping ? (
              <span className="text-green-600 font-medium">typing...</span>
            ) : isOnline ? (
              'online'
            ) : (
              lastSeen
            )}
          </p>
        </div>
        
        <button className="text-gray-600 hover:text-gray-800 transition-colors duration-200 p-1">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages Area with WhatsApp-style background */}
      <div className="flex-1 overflow-y-auto bg-gray-50" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f3f4f6' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}>
        <div className="p-4 space-y-3">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-8 bg-white rounded-lg p-6 mx-4 shadow-sm">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="text-white" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Start chatting with {artist.name}</h3>
              <p className="text-sm text-gray-600">Ask about their work, availability, or design ideas!</p>
            </div>
          ) : (
            <>
              {messages.map((message, index) => {
                const isCurrentUser = message.senderId === user.id;
                const showDate = index === 0 || 
                  formatDate(message.timestamp) !== formatDate(messages[index - 1].timestamp);

                return (
                  <div key={message.id}>
                    {showDate && (
                      <div className="flex justify-center my-4">
                        <div className="bg-white px-3 py-1 rounded-full text-xs text-gray-600 shadow-sm">
                          {formatDate(message.timestamp)}
                        </div>
                      </div>
                    )}
                    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-1`}>
                      <div className={`max-w-xs lg:max-w-md px-3 py-2 rounded-lg shadow-sm ${
                        isCurrentUser 
                          ? 'bg-red-500 text-white rounded-br-sm' 
                          : 'bg-white text-gray-900 rounded-bl-sm border'
                      }`}>
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <div className="flex items-center justify-end gap-1 mt-1">
                          <span className={`text-xs ${
                            isCurrentUser ? 'text-red-100' : 'text-gray-500'
                          }`}>
                            {formatTime(message.timestamp)}
                          </span>
                          {getMessageStatus(message)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {isTyping && (
                <div className="flex justify-start mb-1">
                  <div className="bg-white text-gray-900 px-3 py-2 rounded-lg rounded-bl-sm shadow-sm border">
                    <div className="flex items-center space-x-1">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* WhatsApp-style Message Input */}
      <div className="bg-gray-50 border-t border-gray-200 p-3">
        <form onSubmit={handleSendMessage} className="flex items-end gap-2">
          <button
            type="button"
            className="text-gray-500 hover:text-gray-700 transition-colors duration-200 p-2"
          >
            <Smile size={20} />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder={`Message ${artist.name}...`}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              style={{ minHeight: '40px' }}
            />
          </div>
          
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className={`p-2 rounded-full transition-all duration-200 ${
              newMessage.trim()
                ? 'bg-red-500 hover:bg-red-600 text-white transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};