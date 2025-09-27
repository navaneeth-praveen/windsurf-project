import React, { useState, useEffect } from 'react';
import { MessageCircle, User, CheckCircle, Clock } from 'lucide-react';
import { ChatConversation, Message } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { mockConversations, mockArtists, mockUsers } from '../data/mockData';

interface ChatListProps {
  onSelectChat: (artistId: string) => void;
}

export const ChatList: React.FC<ChatListProps> = ({ onSelectChat }) => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<ChatConversation[]>([]);

  useEffect(() => {
    if (user) {
      // Filter conversations for current user
      const userConversations = mockConversations.filter(conv =>
        conv.participants.includes(user.id)
      );
      setConversations(userConversations);
    }
  }, [user]);

  const getOtherParticipant = (conversation: ChatConversation) => {
    const otherUserId = conversation.participants.find(id => id !== user?.id);
    return mockArtists.find(artist => artist.id === otherUserId) || 
           mockUsers.find(u => u.id === otherUserId);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  };

  if (!user) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Please log in to view your messages</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border">
      <div className="bg-gray-50 border-b border-gray-200 p-4">
        <div className="flex items-center gap-2">
          <MessageCircle size={20} className="text-gray-700" />
          <h2 className="text-lg font-semibold text-gray-900">Chats</h2>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {conversations.length === 0 ? (
          <div className="p-8 text-center bg-gray-50">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No chats yet</h3>
            <p className="text-gray-600 text-sm">
              Start chatting with artists by visiting their profiles and clicking "Message Artist"
            </p>
          </div>
        ) : (
          conversations.map((conversation) => {
            const otherParticipant = getOtherParticipant(conversation);
            const isArtist = mockArtists.some(artist => artist.id === otherParticipant?.id);
            const artist = isArtist ? mockArtists.find(a => a.id === otherParticipant?.id) : null;

            return (
              <div
                key={conversation.id}
                onClick={() => otherParticipant && onSelectChat(otherParticipant.id)}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-all duration-200 active:bg-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                      <User size={20} className="text-white" />
                    </div>
                    {conversation.unreadCount > 0 && (
                      <div className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center px-1">
                        {conversation.unreadCount}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-gray-900 truncate">
                          {otherParticipant?.username || 'Unknown User'}
                        </h3>
                        {artist?.verified && (
                          <CheckCircle className="text-green-500" size={16} />
                        )}
                        {isArtist && (
                          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                            Tattoo Artist
                          </span>
                        )}
                      </div>
                      {conversation.lastMessage && (
                        <div className="flex items-center gap-1">
                          <Clock size={12} className="text-gray-400" />
                          <span className="text-xs text-gray-500">
                          {formatTime(conversation.lastMessage.timestamp)}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {conversation.lastMessage && (
                      <p className={`text-sm truncate mt-1 leading-tight ${
                        conversation.unreadCount > 0 ? 'font-medium text-gray-900' : 'text-gray-500'
                      }`}>
                        {conversation.lastMessage.senderId === user.id ? 'You: ' : ''}
                        {conversation.lastMessage.content}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};