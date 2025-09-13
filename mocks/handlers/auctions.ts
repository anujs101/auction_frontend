// MSW handlers for auction-related API endpoints
import { http, HttpResponse, delay } from 'msw';
import { mockAuctions, mockBids } from '../fixtures/auctions';

export const auctionHandlers = [
  // GET /api/auctions - List auctions with filters
  http.get('/api/auctions', async ({ request }) => {
    await delay(500); // Simulate network delay
    
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const status = url.searchParams.get('status');
    const energyType = url.searchParams.get('energyType');
    const sortBy = url.searchParams.get('sortBy') || 'endTime';
    
    let filteredAuctions = [...mockAuctions];
    
    // Apply filters
    if (status) {
      filteredAuctions = filteredAuctions.filter(a => a.status === status);
    }
    
    if (energyType) {
      filteredAuctions = filteredAuctions.filter(a => a.energyType === energyType);
    }
    
    // Apply sorting
    filteredAuctions.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.currentPrice - b.currentPrice;
        case 'endTime':
          return new Date(a.endsAt).getTime() - new Date(b.endsAt).getTime();
        case 'supply':
          return b.totalSupply - a.totalSupply;
        default:
          return 0;
      }
    });
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const paginatedAuctions = filteredAuctions.slice(startIndex, startIndex + limit);
    
    return HttpResponse.json({
      data: paginatedAuctions,
      success: true,
      pagination: {
        page,
        limit,
        total: filteredAuctions.length,
        hasNext: startIndex + limit < filteredAuctions.length
      }
    });
  }),

  // GET /api/auctions/:id - Get single auction
  http.get('/api/auctions/:id', async ({ params }) => {
    await delay(300);
    
    const auction = mockAuctions.find(a => a.id === params.id);
    
    if (!auction) {
      return new HttpResponse(
        JSON.stringify({ error: 'Auction not found', success: false }),
        { status: 404 }
      );
    }
    
    return HttpResponse.json({
      data: auction,
      success: true
    });
  }),

  // GET /api/auctions/:id/bids - Get auction bids
  http.get('/api/auctions/:id/bids', async ({ params }) => {
    await delay(200);
    
    const auctionBids = mockBids.filter(b => b.auctionId === params.id);
    
    return HttpResponse.json({
      data: auctionBids.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      ),
      success: true
    });
  }),

  // POST /api/auctions/:id/bid - Place a bid
  http.post('/api/auctions/:id/bid', async ({ params, request }) => {
    await delay(1000);
    
    const bidData = await request.json() as any;
    
    // Validate bid data
    if (!bidData.price || !bidData.quantity) {
      return new HttpResponse(
        JSON.stringify({ 
          error: 'Missing required bid data', 
          success: false 
        }),
        { status: 400 }
      );
    }
    
    // Create new bid
    const newBid = {
      id: `bid_${Date.now()}`,
      auctionId: params.id as string,
      bidderAddress: 'mock_user_address',
      bidderName: 'Mock User',
      price: bidData.price,
      quantity: bidData.quantity,
      totalAmount: bidData.price * bidData.quantity,
      timestamp: new Date().toISOString(),
      status: 'pending' as const,
      transactionSignature: `mock_tx_${Date.now()}`
    };
    
    // Add to mock data
    mockBids.push(newBid);
    
    // Update auction current price
    const auction = mockAuctions.find(a => a.id === params.id);
    if (auction) {
      auction.currentPrice = Math.max(auction.currentPrice, bidData.price);
      auction.totalBids += 1;
      auction.topBid = Math.max(auction.topBid, bidData.price);
    }
    
    return HttpResponse.json({
      data: newBid,
      success: true,
      message: 'Bid placed successfully'
    });
  }),

  // POST /api/auctions - Create new auction (organizers only)
  http.post('/api/auctions', async ({ request }) => {
    await delay(800);
    
    const auctionData = await request.json() as any;
    
    // TODO: LOCAL_AI_WIRING: Add actual validation and user role checking
    
    const newAuction = {
      id: `auction_${Date.now()}`,
      ...auctionData,
      organizerId: 'mock_user_id',
      organizerName: 'Mock Organizer',
      currentPrice: auctionData.minimumBid,
      totalBids: 0,
      topBid: 0,
      status: 'upcoming' as const,
      createdAt: new Date().toISOString(),
      sustainabilityScore: Math.floor(Math.random() * 20) + 80 // 80-100
    };
    
    mockAuctions.push(newAuction);
    
    return HttpResponse.json({
      data: newAuction,
      success: true,
      message: 'Auction created successfully'
    });
  })
];