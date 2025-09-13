// MSW handlers for user-related API endpoints
import { http, HttpResponse, delay } from 'msw';

export const userHandlers = [
  // GET /api/user/profile - Get current user profile
  http.get('/api/user/profile', async () => {
    await delay(300);
    
    // TODO: LOCAL_AI_WIRING: Get actual user from wallet connection
    return HttpResponse.json({
      data: {
        id: 'mock_user_id',
        address: '7xMock...Address',
        name: 'Mock User',
        role: 'bidder',
        createdAt: '2024-01-01T00:00:00Z',
        isConnected: true,
        stats: {
          totalBids: 12,
          wonAuctions: 3,
          totalSpent: 2345.67,
          totalEnergyOwned: 8500
        }
      },
      success: true
    });
  }),

  // GET /api/user/portfolio - Get user portfolio
  http.get('/api/user/portfolio', async () => {
    await delay(400);
    
    return HttpResponse.json({
      data: {
        userId: 'mock_user_id',
        usdcBalance: 1000.00,
        energyTokens: [
          {
            tokenId: 'energy_token_1',
            balance: 2500,
            value: 125.50
          },
          {
            tokenId: 'energy_token_2', 
            balance: 1800,
            value: 76.80
          }
        ],
        activeBids: [
          {
            id: 'bid_1',
            auctionId: 'auction_1',
            price: 0.052,
            quantity: 500,
            totalAmount: 26.00,
            status: 'winning',
            timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString()
          }
        ],
        wonAuctions: [
          {
            id: 'auction_settled_1',
            title: 'Solar Farm - Nevada',
            energyType: 'solar',
            quantity: 2000,
            finalPrice: 0.048,
            settledAt: '2024-01-10T15:30:00Z'
          }
        ],
        totalSpent: 2345.67,
        totalEarned: 234.56,
        totalEnergyOwned: 4300
      },
      success: true
    });
  }),

  // GET /api/user/activity - Get user activity feed
  http.get('/api/user/activity', async () => {
    await delay(200);
    
    return HttpResponse.json({
      data: [
        {
          id: 'activity_1',
          type: 'bid_placed',
          description: 'Placed bid on Solar Energy Farm - Texas',
          amount: 26.00,
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          status: 'completed',
          metadata: {
            auctionId: 'auction_1',
            price: 0.052,
            quantity: 500
          }
        },
        {
          id: 'activity_2',
          type: 'auction_won',
          description: 'Won auction: Wind Power Station - California',
          amount: 172.50,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          status: 'completed',
          metadata: {
            auctionId: 'auction_2',
            finalPrice: 0.046,
            quantity: 3750
          }
        },
        {
          id: 'activity_3',
          type: 'token_received',
          description: 'Received 2000 kWh Solar Energy Tokens',
          amount: 0,
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          status: 'completed',
          metadata: {
            tokenSymbol: 'SOL-ENERGY-001',
            quantity: 2000
          }
        }
      ],
      success: true
    });
  })
];