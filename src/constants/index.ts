// App Configuration
export const APP_CONFIG = {
  NAME: 'MunbakPlay',
  DESCRIPTION: '안전하고 즐거운 아웃도어 활동 플랫폼',
  VERSION: '1.0.0',
  THEME_COLOR: '#FFFF00',
  BACKGROUND_COLOR: '#ffffff',
};

// Routes
export const ROUTES = {
  HOME: '/',
  EVENTS: '/events',
  EVENT_DETAIL: '/events/:id',
  BUDDY: '/buddy',
  COMMUNITY: '/community',
  MY_PAGE: '/my-page',
  LOGIN: '/login',
  SIGNUP: '/signup',
} as const;

// Navigation Items
export const NAV_ITEMS = [
  { path: ROUTES.HOME, label: '홈', icon: 'home' },
  { path: ROUTES.EVENTS, label: '이벤트', icon: 'calendar' },
  { path: ROUTES.BUDDY, label: '버디', icon: 'users' },
  { path: ROUTES.COMMUNITY, label: '커뮤니티', icon: 'message-circle' },
  { path: ROUTES.MY_PAGE, label: '마이페이지', icon: 'user' },
];

// Event Categories
export const EVENT_CATEGORIES = {
  running: { label: '러닝', icon: '🏃', color: '#FF6B35' },
  hiking: { label: '하이킹', icon: '🥾', color: '#4CAF50' },
  cycling: { label: '사이클링', icon: '🚴', color: '#2196F3' },
  climbing: { label: '클라이밍', icon: '🧗', color: '#FF9800' },
  swimming: { label: '수영', icon: '🏊', color: '#00BCD4' },
  yoga: { label: '요가', icon: '🧘', color: '#9C27B0' },
  other: { label: '기타', icon: '⭐', color: '#607D8B' },
};

// Firebase Configuration
export const FIREBASE_CONFIG = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "development_key",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "munbakplay.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "munbakplay",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "munbakplay.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abcdef123456"
};