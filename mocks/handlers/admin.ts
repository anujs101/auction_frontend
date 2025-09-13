// MSW handlers for admin-related API endpoints
import { http, HttpResponse, delay } from 'msw';
import { mockAuctions, mockBids } from '../fixtures/auctions';

export const adminHandlers = [
  // GET /api/admin/auctions - Get all auctions for admin management
  http.get('/api/admin/auctions', async ({ request }) => {
    await delay(500);
    
    // Admin endpoint returns all auctions regardless of status
    return HttpResponse.json({
      data: mockAuctions,
      success: true
    });
  }),

  // PUT /api/admin/auctions/:id/seal - Seal an auction (protocol authority only)
  http.put('/api/admin/auctions/:id/seal', async ({ params }) => {
    await delay(1500); // Simulate blockchain transaction time
    
    const auctionId = params.id as string;
    const auction = mockAuctions.find(a => a.id === auctionId);
    
    if (!auction) {
      return new HttpResponse(
        JSON.stringify({ 
          error: 'Auction not found', 
          success: false 
        }),
        { status: 404 }
      );
    }

    if (auction.status !== 'active') {
      return new HttpResponse(
        JSON.stringify({ 
          error: 'Auction is not active', 
          success: false 
        }),
        { status: 400 }
      );
    }

    // Check if auction has ended
    const hasEnded = new Date(auction.endsAt) <= new Date();
    if (!hasEnded) {
      return new HttpResponse(
        JSON.stringify({ 
          error: 'Auction has not ended yet', 
          success: false 
        }),
        { status: 400 }
      );
    }

    // Update auction status to sealed
    auction.status = 'sealed';
    
    // Calculate clearing price (simplified algorithm)
    const auctionBids = mockBids.filter(b => b.auctionId === auctionId);
    const sortedBids = auctionBids.sort((a, b) => b.price - a.price);
    
    let totalDemand = 0;
    let clearingPrice = auction.minimumBid;
    let winningBids = 0;
    
    for (const bid of sortedBids) {
      if (totalDemand + bid.quantity <= auction.totalSupply) {
        totalDemand += bid.quantity;
        clearingPrice = bid.price;
        winningBids++;
        bid.status = 'winning';
      } else {
        bid.status = 'lost';
      }
    }

    // Update auction with final clearing price
    auction.currentPrice = clearingPrice;

    return HttpResponse.json({
      data: {
        auctionId,
        clearingPrice,
        totalVolume: totalDemand,
        winningBids
      },
      success: true,
      message: 'Auction sealed successfully'
    });
  }),

  // PUT /api/admin/auctions/:id/settle - Settle an auction (protocol authority only)
  http.put('/api/admin/auctions/:id/settle', async ({ params }) => {
    await delay(2000); // Simulate blockchain settlement time
    
    const auctionId = params.id as string;
    const auction = mockAuctions.find(a => a.id === auctionId);
    
    if (!auction) {
      return new HttpResponse(
        JSON.stringify({ 
          error: 'Auction not found', 
          success: false 
        }),
        { status: 404 }
      );
    }

    if (auction.status !== 'sealed') {
      return new HttpResponse(
        JSON.stringify({ 
          error: 'Auction is not sealed', 
          success: false 
        }),
        { status: 400 }
      );
    }

    // Update auction status to settled
    auction.status = 'settled';
    
    // Calculate settlement details
    const winningBids = mockBids.filter(b => 
      b.auctionId === auctionId && b.status === 'winning'
    );
    
    let tokensDistributed = 0;
    let proceedsDistributed = 0;
    const settlementTransactions: string[] = [];

    winningBids.forEach(bid => {
      bid.status = 'won';
      tokensDistributed += bid.quantity;
      proceedsDistributed += bid.totalAmount;
      settlementTransactions.push(`mock_settlement_tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
    });

    return HttpResponse.json({
      data: {
        auctionId,
        tokensDistributed,
        proceedsDistributed,
        settlementTransactions
      },
      success: true,
      message: 'Auction settled successfully'
    });
  }),

  // PUT /api/admin/protocol/fees - Update protocol fees (protocol authority only)
  http.put('/api/admin/protocol/fees', async ({ request }) => {
    await delay(1000);
    
    const feeData = await request.json() as any;
    
    if (!feeData.protocolFee || feeData.protocolFee < 0 || feeData.protocolFee > 10) {
      return new HttpResponse(
        JSON.stringify({ 
          error: 'Invalid protocol fee. Must be between 0% and 10%', 
          success: false 
        }),
        { status: 400 }
      );
    }

    // TODO: LOCAL_AI_WIRING: Update actual protocol fee in smart contract
    
    return HttpResponse.json({
      data: {
        protocolFee: feeData.protocolFee,
        updatedAt: new Date().toISOString()
      },
      success: true,
      message: 'Protocol fees updated successfully'
    });
  }),

  // POST /api/admin/protocol/emergency-pause - Emergency pause protocol (protocol authority only)
  http.post('/api/admin/protocol/emergency-pause', async ({ request }) => {
    await delay(800);
    
    // TODO: LOCAL_AI_WIRING: Implement actual emergency pause in smart contract
    
    return HttpResponse.json({
      data: {
        paused: true,
        pausedAt: new Date().toISOString()
      },
      success: true,
      message: 'Emergency pause activated successfully'
    });
  }),

  // GET /api/admin/protocol/stats - Get protocol statistics
  http.get('/api/admin/protocol/stats', async ({ request }) => {
    await delay(300);
    
    // Calculate mock protocol statistics
    const totalVolume = mockBids.reduce((sum, bid) => sum + bid.totalAmount, 0);
    const totalFees = totalVolume * 0.01; // 1% protocol fee
    const activeUsers = new Set(mockBids.map(bid => bid.bidderAddress)).size;
    
    return HttpResponse.json({
      data: {
        protocolFee: 1.0, // 1%
        totalVolume,
        activeUsers,
        protocolRevenue: totalFees,
        totalAuctions: mockAuctions.length,
        activeAuctions: mockAuctions.filter(a => a.status === 'active').length,
        completedAuctions: mockAuctions.filter(a => a.status === 'settled').length,
        totalBids: mockBids.length
      },
      success: true
    });
  })
];
