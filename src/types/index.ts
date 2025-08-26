// User Types
export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  profile: UserProfile;
  settings: UserSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  age?: number;
  gender?: 'male' | 'female' | 'other';
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  interests: string[];
  achievements: Achievement[];
}

export interface UserSettings {
  notifications: boolean;
  privacy: PrivacySettings;
  language: 'ko' | 'en';
  theme: 'light' | 'dark' | 'auto';
}

export interface PrivacySettings {
  profileVisible: boolean;
  locationSharing: boolean;
  activitySharing: boolean;
}

// Event Types
export interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  date: Date;
  location: Location;
  price: number;
  capacity: number;
  organizerId: string;
  participants: string[];
  images: string[];
  tags: string[];
  difficulty: 'easy' | 'moderate' | 'hard' | 'expert';
  duration: number; // in minutes
  status: 'active' | 'cancelled' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

export type EventCategory = 
  | 'running' 
  | 'hiking' 
  | 'cycling' 
  | 'climbing' 
  | 'swimming' 
  | 'yoga' 
  | 'other';

export interface Location {
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  landmark?: string;
}

// Booking Types
export interface Booking {
  id: string;
  userId: string;
  eventId: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentInfo?: PaymentInfo;
  bookedAt: Date;
}

export interface PaymentInfo {
  amount: number;
  currency: 'KRW';
  method: 'card' | 'kakao_pay' | 'naver_pay' | 'toss_pay';
  transactionId: string;
  paidAt: Date;
}

// Achievement Types
export interface Achievement {
  id: string;
  type: 'distance' | 'events' | 'buddies' | 'social' | 'safety';
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}