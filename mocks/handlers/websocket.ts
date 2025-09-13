// MSW handlers for WebSocket simulation
import { http, HttpResponse } from 'msw';

export const websocketHandlers = [
  // WebSocket connection endpoint (for REST fallback)
  http.get('/api/ws/connect', async () => {
    return HttpResponse.json({
      success: true,
      message: 'WebSocket simulation active',
      events: ['bid:new', 'auction:updated', 'tx:confirmed']
    });
  })
];

// WebSocket Event Simulation
const simulateWebSocketEvents = () => {
  const events = [
    {
      type: 'bid:new',
      generateData: () => ({
        id: `bid_${Date.now()}`,
        auctionId: 'auction_1',
        price: (Math.random() * 0.01 + 0.05).toFixed(3),
        quantity: Math.floor(Math.random() * 500) + 100,
        bidderAddress: `mock_${Math.random().toString(36).substr(2, 6)}`,
        timestamp: new Date().toISOString()
      }),
      interval: 5000 // Every 5 seconds
    },
    {
      type: 'auction:updated',
      generateData: () => ({
        auctionId: 'auction_1',
        currentPrice: (Math.random() * 0.01 + 0.05).toFixed(3),
        totalBids: Math.floor(Math.random() * 50) + 20,
        timestamp: new Date().toISOString()
      }),
      interval: 10000 // Every 10 seconds
    },
    {
      type: 'tx:confirmed',
      generateData: () => ({
        signature: `mock_confirmed_${Date.now()}`,
        status: 'confirmed',
        confirmations: 32,
        timestamp: new Date().toISOString()
      }),
      interval: 15000 // Every 15 seconds
    }
  ];

  // Only run in browser environment
  if (typeof window !== 'undefined') {
    events.forEach((event) => {
      setInterval(() => {
        window.dispatchEvent(new CustomEvent('mock-websocket', {
          detail: {
            type: event.type,
            data: event.generateData(),
            timestamp: new Date().toISOString()
          }
        }));
      }, event.interval);
    });
  }
};

// Export for manual initialization from providers
export { simulateWebSocketEvents };