import { Artist, Studio, PortfolioImage, User, Booking } from '../types';
import { Message, ChatConversation } from '../types';

export const mockStudios: Studio[] = [
  {
    id: 'studio-1',
    name: 'Ink & Soul Studio',
    location: 'Downtown',
    address: '123 Art Street, Creative District'
  },
  {
    id: 'studio-2',
    name: 'Black Rose Tattoo',
    location: 'Midtown',
    address: '456 Tattoo Ave, Arts Quarter'
  },
  {
    id: 'studio-3',
    name: 'Sacred Needle',
    location: 'Eastside',
    address: '789 Design Blvd, Artistic Hub'
  }
];

export const mockArtists: Artist[] = [
  {
    id: 'artist-1',
    name: 'Marcus Rivera',
    studioId: 'studio-1',
    verified: true,
    specialties: ['Traditional', 'Neo-Traditional', 'Color Work'],
    bio: 'Award-winning tattoo artist with 8 years of experience specializing in vibrant traditional and neo-traditional pieces.',
    experience: '8 years',
    rating: 4.9,
    reviewCount: 127
  },
  {
    id: 'artist-2',
    name: 'Luna Chen',
    studioId: 'studio-2',
    verified: true,
    specialties: ['Fine Line', 'Minimalist', 'Geometric'],
    bio: 'Precision artist known for delicate fine line work and intricate geometric designs.',
    experience: '5 years',
    rating: 4.8,
    reviewCount: 89
  },
  {
    id: 'artist-3',
    name: 'Jake Thompson',
    studioId: 'studio-1',
    verified: true,
    specialties: ['Realism', 'Black & Grey', 'Portraits'],
    bio: 'Master of photorealistic tattoos and stunning black & grey portrait work.',
    experience: '12 years',
    rating: 4.9,
    reviewCount: 203
  },
  {
    id: 'artist-4',
    name: 'Sofia Vasquez',
    studioId: 'studio-3',
    verified: true,
    specialties: ['Watercolor', 'Abstract', 'Floral'],
    bio: 'Creative artist specializing in unique watercolor techniques and abstract floral designs.',
    experience: '6 years',
    rating: 4.7,
    reviewCount: 156
  }
];

export const mockPortfolio: PortfolioImage[] = [
  // Marcus Rivera's portfolio
  {
    id: 'portfolio-1',
    artistId: 'artist-1',
    imageUrl: 'https://images.pexels.com/photos/1557208/pexels-photo-1557208.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Traditional rose with banner',
    category: 'Traditional'
  },
  {
    id: 'portfolio-2',
    artistId: 'artist-1',
    imageUrl: 'https://images.pexels.com/photos/1557210/pexels-photo-1557210.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Neo-traditional eagle',
    category: 'Neo-Traditional'
  },
  {
    id: 'portfolio-3',
    artistId: 'artist-1',
    imageUrl: 'https://images.pexels.com/photos/1557211/pexels-photo-1557211.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Colorful traditional snake',
    category: 'Color Work'
  },
  // Luna Chen's portfolio
  {
    id: 'portfolio-4',
    artistId: 'artist-2',
    imageUrl: 'https://images.pexels.com/photos/1557215/pexels-photo-1557215.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Minimalist geometric design',
    category: 'Geometric'
  },
  {
    id: 'portfolio-5',
    artistId: 'artist-2',
    imageUrl: 'https://images.pexels.com/photos/1557216/pexels-photo-1557216.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fine line botanical piece',
    category: 'Fine Line'
  },
  {
    id: 'portfolio-6',
    artistId: 'artist-2',
    imageUrl: 'https://images.pexels.com/photos/1557217/pexels-photo-1557217.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Simple minimalist symbol',
    category: 'Minimalist'
  },
  // Jake Thompson's portfolio
  {
    id: 'portfolio-7',
    artistId: 'artist-3',
    imageUrl: 'https://images.pexels.com/photos/1557220/pexels-photo-1557220.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Realistic portrait tattoo',
    category: 'Portraits'
  },
  {
    id: 'portfolio-8',
    artistId: 'artist-3',
    imageUrl: 'https://images.pexels.com/photos/1557221/pexels-photo-1557221.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Black & grey wildlife piece',
    category: 'Black & Grey'
  },
  {
    id: 'portfolio-9',
    artistId: 'artist-3',
    imageUrl: 'https://images.pexels.com/photos/1557222/pexels-photo-1557222.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Hyper-realistic eye tattoo',
    category: 'Realism'
  },
  // Sofia Vasquez's portfolio
  {
    id: 'portfolio-10',
    artistId: 'artist-4',
    imageUrl: 'https://images.pexels.com/photos/1557225/pexels-photo-1557225.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Watercolor flowers',
    category: 'Watercolor'
  },
  {
    id: 'portfolio-11',
    artistId: 'artist-4',
    imageUrl: 'https://images.pexels.com/photos/1557226/pexels-photo-1557226.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Abstract floral design',
    category: 'Abstract'
  },
  {
    id: 'portfolio-12',
    artistId: 'artist-4',
    imageUrl: 'https://images.pexels.com/photos/1557227/pexels-photo-1557227.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Delicate botanical piece',
    category: 'Floral'
  }
];

export const mockUsers: User[] = [
  {
    id: 'user-1',
    username: 'john_doe',
    email: 'john@example.com',
    isArtist: false
  },
  {
    id: 'user-2',
    username: 'jane_artist',
    email: 'jane@example.com',
    isArtist: true
  }
];

export const mockBookings: Booking[] = [
  {
    id: 'booking-1',
    userId: 'user-1',
    artistId: 'artist-1',
    appointmentTime: '2024-02-15T14:00:00',
    status: 'confirmed',
    notes: 'Looking for a traditional rose design on forearm'
  },
  {
    id: 'booking-2',
    userId: 'user-1',
    artistId: 'artist-2',
    appointmentTime: '2024-02-20T16:00:00',
    status: 'pending',
    notes: 'Interested in fine line geometric piece'
  }
];

export const mockMessages: Message[] = [
  {
    id: 'msg-1',
    senderId: 'user-1',
    receiverId: 'artist-1',
    content: 'Hi Marcus! I love your traditional work. I\'m interested in getting a rose tattoo on my forearm.',
    timestamp: '2024-01-15T10:30:00',
    read: true
  },
  {
    id: 'msg-2',
    senderId: 'artist-1',
    receiverId: 'user-1',
    content: 'Thank you! I\'d love to work on that with you. Do you have any specific style or color preferences in mind?',
    timestamp: '2024-01-15T11:15:00',
    read: true
  },
  {
    id: 'msg-3',
    senderId: 'user-1',
    receiverId: 'artist-1',
    content: 'I was thinking something with vibrant reds and maybe some green leaves. Traditional style like the ones in your portfolio.',
    timestamp: '2024-01-15T11:45:00',
    read: true
  },
  {
    id: 'msg-4',
    senderId: 'artist-1',
    receiverId: 'user-1',
    content: 'Perfect! That sounds like a great piece. I can definitely create something beautiful for you. Would you like to schedule a consultation to discuss the design in detail?',
    timestamp: '2024-01-15T12:20:00',
    read: false
  }
];

export const mockConversations: ChatConversation[] = [
  {
    id: 'conv-1',
    participants: ['user-1', 'artist-1'],
    lastMessage: mockMessages[3],
    unreadCount: 1
  }
];