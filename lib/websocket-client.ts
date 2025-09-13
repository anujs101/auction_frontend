/**
 * WebSocket Client for Energy Auction Platform
 * 
 * This module provides a centralized WebSocket client that can switch
 * between mock and real WebSocket connections based on configuration.
 */

import { API_CONFIG, buildWsUrl, shouldUseMockWebSocket } from './api-config';

export interface WebSocketMessage {
  type: string;
  payload: any;
  timestamp: string;
}

export interface WebSocketClient {
  connect(): Promise<void>;
  disconnect(): void;
  subscribe(event: string, callback: (data: any) => void): () => void;
  unsubscribe(event: string, callback: (data: any) => void): void;
  send(message: WebSocketMessage): void;
  isConnected(): boolean;
}

class RealWebSocketClient implements WebSocketClient {
  private ws: WebSocket | null = null;
  private eventListeners: Map<string, Set<(data: any) => void>> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  async connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(buildWsUrl('/ws'));
        
        this.ws.onopen = () => {
          console.log('WebSocket connected');
          this.reconnectAttempts = 0;
          resolve();
        };
        
        this.ws.onmessage = (event) => {
          try {
            const message: WebSocketMessage = JSON.parse(event.data);
            this.handleMessage(message);
          } catch (error) {
            console.error('Failed to parse WebSocket message:', error);
          }
        };
        
        this.ws.onclose = () => {
          console.log('WebSocket disconnected');
          this.attemptReconnect();
        };
        
        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          reject(error);
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.eventListeners.clear();
  }

  subscribe(event: string, callback: (data: any) => void): () => void {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }
    this.eventListeners.get(event)!.add(callback);
    
    // Return unsubscribe function
    return () => this.unsubscribe(event, callback);
  }

  unsubscribe(event: string, callback: (data: any) => void): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.delete(callback);
      if (listeners.size === 0) {
        this.eventListeners.delete(event);
      }
    }
  }

  send(message: WebSocketMessage): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket not connected, message not sent:', message);
    }
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  private handleMessage(message: WebSocketMessage): void {
    const listeners = this.eventListeners.get(message.type);
    if (listeners) {
      listeners.forEach(callback => callback(message.payload));
    }
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      
      setTimeout(() => {
        this.connect().catch(error => {
          console.error('Reconnection failed:', error);
        });
      }, this.reconnectDelay * this.reconnectAttempts);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }
}

class MockWebSocketClient implements WebSocketClient {
  private eventListeners: Map<string, Set<(data: any) => void>> = new Map();
  private connected = false;
  private mockInterval: NodeJS.Timeout | null = null;

  async connect(): Promise<void> {
    console.log('Mock WebSocket connected');
    this.connected = true;
    this.startMockEvents();
  }

  disconnect(): void {
    console.log('Mock WebSocket disconnected');
    this.connected = false;
    if (this.mockInterval) {
      clearInterval(this.mockInterval);
      this.mockInterval = null;
    }
    this.eventListeners.clear();
  }

  subscribe(event: string, callback: (data: any) => void): () => void {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, new Set());
    }
    this.eventListeners.get(event)!.add(callback);
    
    return () => this.unsubscribe(event, callback);
  }

  unsubscribe(event: string, callback: (data: any) => void): void {
    const listeners = this.eventListeners.get(event);
    if (listeners) {
      listeners.delete(callback);
      if (listeners.size === 0) {
        this.eventListeners.delete(event);
      }
    }
  }

  send(message: WebSocketMessage): void {
    console.log('Mock WebSocket message sent:', message);
  }

  isConnected(): boolean {
    return this.connected;
  }

  private startMockEvents(): void {
    // Simulate periodic bid updates
    this.mockInterval = setInterval(() => {
      if (this.connected) {
        this.emitMockBidUpdate();
        this.emitMockPriceUpdate();
      }
    }, 3000);
  }

  private emitMockBidUpdate(): void {
    const mockBid = {
      id: `bid-${Date.now()}`,
      auctionId: 'auction-1',
      bidder: {
        id: `user-${Math.floor(Math.random() * 1000)}`,
        name: `Bidder ${Math.floor(Math.random() * 100)}`,
        avatar: '/avatars/default.jpg',
      },
      amount: Math.random() * 0.1 + 0.15, // Random price between 0.15 and 0.25
      quantity: Math.floor(Math.random() * 1000) + 100,
      timestamp: new Date().toISOString(),
    };

    this.handleMessage({
      type: API_CONFIG.WS_EVENTS.BID_PLACED,
      payload: mockBid,
      timestamp: new Date().toISOString(),
    });
  }

  private emitMockPriceUpdate(): void {
    const mockPriceUpdate = {
      auctionId: 'auction-1',
      currentPrice: Math.random() * 0.1 + 0.15,
      volume: Math.floor(Math.random() * 5000) + 1000,
      timestamp: new Date().toISOString(),
    };

    this.handleMessage({
      type: API_CONFIG.WS_EVENTS.PRICE_UPDATE,
      payload: mockPriceUpdate,
      timestamp: new Date().toISOString(),
    });
  }

  private handleMessage(message: WebSocketMessage): void {
    const listeners = this.eventListeners.get(message.type);
    if (listeners) {
      listeners.forEach(callback => callback(message.payload));
    }
  }
}

// Singleton WebSocket client instance
let wsClient: WebSocketClient | null = null;

export const getWebSocketClient = (): WebSocketClient => {
  if (!wsClient) {
    wsClient = shouldUseMockWebSocket() 
      ? new MockWebSocketClient() 
      : new RealWebSocketClient();
  }
  return wsClient;
};

// Convenience hooks for React components
export const useWebSocket = () => {
  const client = getWebSocketClient();
  
  return {
    connect: () => client.connect(),
    disconnect: () => client.disconnect(),
    subscribe: (event: string, callback: (data: any) => void) => client.subscribe(event, callback),
    send: (message: WebSocketMessage) => client.send(message),
    isConnected: () => client.isConnected(),
  };
};
