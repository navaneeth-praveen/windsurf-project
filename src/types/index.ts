export interface User {
  id: string;
  username: string;
  email: string;
  isArtist: boolean;
}

export interface Studio {
  id: string;
  name: string;
  location: string;
  address: string;
}

export interface Artist {
  id: string;
  name: string;
  studioId: string;
  studio?: Studio;
  verified: boolean;
  specialties: string[];
  bio: string;
  experience: string;
  rating: number;
  reviewCount: number;
}

export interface PortfolioImage {
  id: string;
  artistId: string;
  imageUrl: string;
  description: string;
  category: string;
}

export interface Booking {
  id: string;
  userId: string;
  artistId: string;
  appointmentTime: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes: string;
  artist?: Artist;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string, isArtist: boolean) => Promise<boolean>;
  logout: () => void;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface ChatConversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
}