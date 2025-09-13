// Core type definitions for Energy Auction dApp
// Backend-compatible types for production use

// Authentication types (matching backend)
export interface AuthUser {
  id: string;
  walletAddress: string;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt: Date | null;
}

export interface AuthenticatedRequest {
  user: AuthUser;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
}

// Blockchain types (matching backend)
export interface TimeslotData {
  epoch: number;
  startTime: Date;
  endTime: Date;
  reservePrice: number;
  clearingPrice: number | null;
  totalSupply: number;
  totalDemand: number;
  status: 'pending' | 'active' | 'cleared' | 'cancelled';
  bidsCount: number;
  suppliesCount: number;
}

export interface BidData {
  id: string;
  bidder: string;
  timeslotEpoch: number;
  price: number;
  quantity: number;
  timestamp: Date;
  status: 'active' | 'filled' | 'cancelled';
  transactionSignature?: string;
}

export interface SupplyData {
  id: string;
  supplier: string;
  timeslotEpoch: number;
  reservePrice: number;
  quantity: number;
  timestamp: Date;
  status: 'committed' | 'selected' | 'cancelled';
  transactionSignature?: string;
}

export interface User {
  id: string;
  address: string;
  name?: string;
  avatar?: string;
  role: 'bidder' | 'organizer' | 'admin';
  createdAt: string;
  isConnected: boolean;
}

export interface Auction {
  id: string;
  title: string;
  description: string;
  organizerId: string;
  organizerName: string;
  energyType: 'solar' | 'wind' | 'hydro' | 'geothermal' | 'biomass';
  totalSupply: number; // kWh
  minimumBid: number; // USDC
  currentPrice: number; // USDC per kWh
  totalBids: number;
  topBid: number;
  status: 'upcoming' | 'active' | 'sealed' | 'ended' | 'settled';
  startsAt: string;
  endsAt: string;
  createdAt: string;
  image: string;
  location?: string;
  certifications: string[];
  sustainabilityScore: number;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderAddress: string;
  bidderName?: string;
  price: number; // USDC per kWh
  quantity: number; // kWh
  totalAmount: number; // price * quantity
  timestamp: string;
  status: 'pending' | 'confirmed' | 'outbid' | 'winning' | 'won' | 'lost';
  transactionSignature?: string;
}

export interface EnergyToken {
  id: string;
  symbol: string;
  name: string;
  supply: number;
  decimals: number;
  mintAddress: string;
  organizerId: string;
  energyType: 'solar' | 'wind' | 'hydro' | 'geothermal' | 'biomass';
  certifications: string[];
  metadata: {
    image: string;
    description: string;
    location: string;
    generationPeriod: {
      start: string;
      end: string;
    };
  };
}

export interface Transaction {
  id: string;
  signature?: string;
  type: 'bid' | 'mint' | 'settle' | 'withdraw';
  status: 'pending' | 'processing' | 'confirmed' | 'failed';
  amount: number;
  fee: number;
  timestamp: string;
  blockTime?: number;
  confirmations: number;
  from: string;
  to: string;
  metadata?: Record<string, any>;
}

export interface Portfolio {
  userId: string;
  usdcBalance: number;
  energyTokens: {
    tokenId: string;
    balance: number;
    value: number;
  }[];
  activeBids: Bid[];
  wonAuctions: Auction[];
  totalSpent: number;
  totalEarned: number;
  totalEnergyOwned: number;
}

export interface AuctionFilters {
  status?: Auction['status'][];
  energyType?: Auction['energyType'][];
  priceRange?: {
    min: number;
    max: number;
  };
  supplyRange?: {
    min: number;
    max: number;
  };
  location?: string;
  sortBy?: 'endTime' | 'price' | 'supply' | 'created';
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface WebSocketEvent {
  type: 'bid:new' | 'auction:updated' | 'auction:ended' | 'tx:confirmed' | 'user:connected';
  data: any;
  timestamp: string;
  userId?: string;
}

// Form types
export interface BidFormData {
  auctionId: string;
  price: number;
  quantity: number;
  maxPrice?: number;
}

export interface AuctionFormData {
  title: string;
  description: string;
  energyType: Auction['energyType'];
  totalSupply: number;
  minimumBid: number;
  duration: number; // hours
  location: string;
  certifications: string[];
  images: string[];
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
  };
}

// WebSocket types
export interface WebSocketMessage {
  id: string;
  type: string;
  data: any;
  timestamp: string;
}

// Chart data types
export interface PricePoint {
  timestamp: string;
  price: number;
  volume?: number;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor?: string;
    backgroundColor?: string;
  }[];
}

// Error types
export interface ApiError {
  message: string;
  code: string;
  details?: Record<string, any>;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}