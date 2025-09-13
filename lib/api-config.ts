/**
 * API Configuration for Energy Auction Platform
 * 
 * This file centralizes all API configuration and endpoints,
 * making it easy to switch between mock and production backends.
 */

// Environment-based configuration
export const API_CONFIG = {
  // Base URLs
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001',
  WS_URL: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3001',
  
  // Feature flags
  USE_MSW: process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_USE_MSW === 'true',
  USE_MOCK_WEBSOCKET: process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_USE_MOCK_WS === 'true',
  
  // API endpoints
  ENDPOINTS: {
    // Authentication
    AUTH: {
      LOGIN: '/api/auth/login',
      LOGOUT: '/api/auth/logout',
      VERIFY: '/api/auth/verify',
      REFRESH: '/api/auth/refresh',
    },
    
    // Auctions
    AUCTIONS: {
      LIST: '/api/auctions',
      DETAIL: (id: string) => `/api/auctions/${id}`,
      CREATE: '/api/auctions',
      UPDATE: (id: string) => `/api/auctions/${id}`,
      DELETE: (id: string) => `/api/auctions/${id}`,
    },
    
    // Bids
    BIDS: {
      LIST: (auctionId: string) => `/api/auctions/${auctionId}/bids`,
      CREATE: (auctionId: string) => `/api/auctions/${auctionId}/bids`,
      UPDATE: (auctionId: string, bidId: string) => `/api/auctions/${auctionId}/bids/${bidId}`,
      DELETE: (auctionId: string, bidId: string) => `/api/auctions/${auctionId}/bids/${bidId}`,
    },
    
    // Energy tokens
    ENERGY: {
      MINT: '/api/energy/mint',
      BALANCE: '/api/energy/balance',
      TRANSFER: '/api/energy/transfer',
      REDEEM: (auctionId: string) => `/api/auctions/${auctionId}/redeem-tokens`,
    },
    
    // User management
    USERS: {
      PROFILE: '/api/users/profile',
      UPDATE_PROFILE: '/api/users/profile',
      DASHBOARD: '/api/users/dashboard',
      TRANSACTIONS: '/api/users/transactions',
      PROCEEDS: '/api/users/proceeds',
      PORTFOLIO: '/api/users/portfolio',
    },
    
    // Wallet integration
    WALLET: {
      CONNECT: '/api/wallet/connect',
      DISCONNECT: '/api/wallet/disconnect',
      SIGN_MESSAGE: '/api/wallet/sign-message',
      SIGN_TRANSACTION: '/api/wallet/sign-transaction',
    },
    
    // Admin endpoints
    ADMIN: {
      USERS: '/api/admin/users',
      AUCTIONS: '/api/admin/auctions',
      ANALYTICS: '/api/admin/analytics',
      SYSTEM_STATUS: '/api/admin/system-status',
    },
  },
  
  // WebSocket events
  WS_EVENTS: {
    // Connection events
    CONNECT: 'connect',
    DISCONNECT: 'disconnect',
    ERROR: 'error',
    
    // Auction events
    AUCTION_CREATED: 'auction:created',
    AUCTION_UPDATED: 'auction:updated',
    AUCTION_ENDED: 'auction:ended',
    
    // Bid events
    BID_PLACED: 'bid:placed',
    BID_UPDATED: 'bid:updated',
    BID_CANCELLED: 'bid:cancelled',
    
    // Price events
    PRICE_UPDATE: 'price:update',
    MARKET_DATA: 'market:data',
    
    // User events
    USER_JOINED: 'user:joined',
    USER_LEFT: 'user:left',
    
    // System events
    SYSTEM_MAINTENANCE: 'system:maintenance',
    SYSTEM_ALERT: 'system:alert',
  },
  
  // Request configuration
  REQUEST_CONFIG: {
    timeout: 30000, // 30 seconds
    retries: 3,
    retryDelay: 1000, // 1 second
  },
  
  // Cache configuration
  CACHE_CONFIG: {
    defaultStaleTime: 5 * 60 * 1000, // 5 minutes
    defaultCacheTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
  },
};

/**
 * Helper function to build full API URLs
 */
export const buildApiUrl = (endpoint: string): string => {
  if (endpoint.startsWith('http')) {
    return endpoint;
  }
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

/**
 * Helper function to build WebSocket URLs
 */
export const buildWsUrl = (path: string = ''): string => {
  return `${API_CONFIG.WS_URL}${path}`;
};

/**
 * Environment detection helpers
 */
export const isProduction = () => process.env.NODE_ENV === 'production';
export const isDevelopment = () => process.env.NODE_ENV === 'development';
export const isTest = () => process.env.NODE_ENV === 'test';

/**
 * Feature flag helpers
 */
export const shouldUseMSW = () => API_CONFIG.USE_MSW;
export const shouldUseMockWebSocket = () => API_CONFIG.USE_MOCK_WEBSOCKET;
