'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState, useEffect } from 'react';

// Initialize MSW for development (client-side only to avoid SSR issues)
async function enableMocking() {
  if (typeof window !== 'undefined') {
    const { worker } = await import('../mocks/browser');
    return worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: '/mockServiceWorker.js'
      }
    });
  }
  return Promise.resolve();
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => 
    new QueryClient({
      defaultOptions: {
        queries: {
          // TODO: LOCAL_AI_WIRING: Configure proper stale time and cache invalidation
          staleTime: 5 * 60 * 1000, // 5 minutes
          gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
        },
      },
    })
  );

  const [isMockingEnabled, setIsMockingEnabled] = useState(false);

  useEffect(() => {
    // Enable MSW in development
    if (process.env.NODE_ENV === 'development') {
      enableMocking().then(() => {
        setIsMockingEnabled(true);
        // Start WebSocket simulation after MSW is ready
        if (typeof window !== 'undefined') {
          const { simulateWebSocketEvents } = require('../mocks/handlers/websocket');
          setTimeout(() => {
            simulateWebSocketEvents();
          }, 1000);
        }
      }).catch((error) => {
        console.warn('MSW failed to start:', error);
        setIsMockingEnabled(true); // Continue without MSW
      });
    } else {
      setIsMockingEnabled(true);
    }
  }, []);

  if (!isMockingEnabled) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Initializing Energy Auction dApp...</p>
        </div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}