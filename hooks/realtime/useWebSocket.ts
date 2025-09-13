'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { WebSocketEvent } from '@/types';

// TODO: LOCAL_AI_WIRING: Replace with real WebSocket connection
const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3000';

interface UseWebSocketOptions {
  onConnect?: () => void;
  onDisconnect?: () => void;
  onError?: (error: Event) => void;
  autoReconnect?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

export const useWebSocket = (options: UseWebSocketOptions = {}) => {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<WebSocketEvent | null>(null);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>();
  const reconnectAttemptsRef = useRef(0);
  
  const {
    onConnect,
    onDisconnect,
    onError,
    autoReconnect = true,
    reconnectInterval = 3000,
    maxReconnectAttempts = 5
  } = options;

  const connect = useCallback(() => {
    // TODO: LOCAL_AI_WIRING: Replace with real WebSocket connection
    console.log('Would connect to WebSocket:', WS_URL);
    
    // For now, simulate connection with mock events
    setIsConnected(true);
    setConnectionError(null);
    onConnect?.();
    
    // Listen for mock WebSocket events
    const handleMockEvent = (event: CustomEvent) => {
      const wsEvent: WebSocketEvent = {
        type: event.detail.type,
        data: event.detail.data,
        timestamp: event.detail.timestamp
      };
      setLastMessage(wsEvent);
    };
    
    window.addEventListener('mock-websocket', handleMockEvent as EventListener);
    
    return () => {
      window.removeEventListener('mock-websocket', handleMockEvent as EventListener);
    };
  }, [onConnect]);

  const disconnect = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    
    setIsConnected(false);
    onDisconnect?.();
  }, [onDisconnect]);

  const reconnect = useCallback(() => {
    if (reconnectAttemptsRef.current >= maxReconnectAttempts) {
      setConnectionError('Max reconnection attempts reached');
      return;
    }
    
    reconnectAttemptsRef.current++;
    
    reconnectTimeoutRef.current = setTimeout(() => {
      connect();
    }, reconnectInterval);
  }, [connect, reconnectInterval, maxReconnectAttempts]);

  const sendMessage = useCallback((message: any) => {
    // TODO: LOCAL_AI_WIRING: Send message through real WebSocket
    console.log('Would send WebSocket message:', message);
  }, []);

  useEffect(() => {
    const cleanup = connect();
    
    return () => {
      cleanup?.();
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    isConnected,
    lastMessage,
    connectionError,
    sendMessage,
    reconnect,
    disconnect
  };
};

export const useWebSocketSubscription = (
  eventType: string,
  handler: (data: any) => void,
  enabled: boolean = true
) => {
  const { lastMessage } = useWebSocket();
  
  useEffect(() => {
    if (!enabled || !lastMessage || lastMessage.type !== eventType) {
      return;
    }
    
    handler(lastMessage.data);
  }, [lastMessage, eventType, handler, enabled]);
};