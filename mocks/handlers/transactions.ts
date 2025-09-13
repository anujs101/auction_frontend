// MSW handlers for transaction-related API endpoints
import { http, HttpResponse, delay } from 'msw';

export const transactionHandlers = [
  // POST /api/transactions/prepare - Prepare transaction for signing
  http.post('/api/transactions/prepare', async ({ request }) => {
    await delay(800);
    
    const transactionData = await request.json() as any;
    
    // TODO: LOCAL_AI_WIRING: Generate actual unsigned transaction
    return HttpResponse.json({
      data: {
        transaction: 'mock_base64_unsigned_transaction_' + Date.now(),
        metadata: {
          type: transactionData.type,
          estimatedFee: 0.000005, // SOL
          accounts: [
            'mock_user_account',
            'mock_program_account',
            'mock_auction_account'
          ],
          instructions: [
            {
              programId: 'mock_energy_program_id',
              accounts: ['account1', 'account2'],
              data: 'mock_instruction_data'
            }
          ]
        }
      },
      success: true
    });
  }),

  // POST /api/transactions/submit - Submit signed transaction
  http.post('/api/transactions/submit', async ({ request }) => {
    await delay(1200);
    
    const signedTransaction = await request.json() as any;
    
    // TODO: LOCAL_AI_WIRING: Submit to Solana network
    const transactionSignature = `mock_signature_${Date.now()}_${Math.random().toString(36).substr(2, 8)}`;
    
    return HttpResponse.json({
      data: {
        signature: transactionSignature,
        status: 'pending',
        timestamp: new Date().toISOString()
      },
      success: true,
      message: 'Transaction submitted successfully'
    });
  }),

  // GET /api/transactions/:signature - Get transaction status
  http.get('/api/transactions/:signature', async ({ params }) => {
    await delay(300);
    
    // Simulate different transaction states
    const states = ['pending', 'confirmed', 'failed'];
    const randomState = states[Math.floor(Math.random() * states.length)];
    
    return HttpResponse.json({
      data: {
        signature: params.signature,
        status: randomState,
        confirmations: randomState === 'confirmed' ? 32 : 0,
        blockTime: randomState === 'confirmed' ? Date.now() / 1000 : undefined,
        fee: 0.000005,
        slot: randomState === 'confirmed' ? Math.floor(Math.random() * 1000000) + 150000000 : undefined,
        error: randomState === 'failed' ? 'Insufficient funds' : undefined
      },
      success: true
    });
  }),

  // GET /api/transactions - Get user transaction history
  http.get('/api/transactions', async ({ request }) => {
    await delay(400);
    
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    
    const mockTransactions = [
      {
        id: 'tx_1',
        signature: 'mock_signature_1',
        type: 'bid',
        status: 'confirmed',
        amount: 26.00,
        fee: 0.000005,
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        blockTime: Date.now() / 1000 - 900,
        confirmations: 45,
        from: 'mock_user_address',
        to: 'mock_auction_address',
        metadata: {
          auctionId: 'auction_1',
          bidAmount: 26.00
        }
      },
      {
        id: 'tx_2',
        signature: 'mock_signature_2',
        type: 'settle',
        status: 'confirmed',
        amount: 172.50,
        fee: 0.000008,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        blockTime: Date.now() / 1000 - 7200,
        confirmations: 128,
        from: 'mock_auction_address',
        to: 'mock_user_address',
        metadata: {
          auctionId: 'auction_2',
          energyTokens: 3750
        }
      }
    ];
    
    return HttpResponse.json({
      data: mockTransactions.slice((page - 1) * limit, page * limit),
      success: true,
      pagination: {
        page,
        limit,
        total: mockTransactions.length,
        hasNext: page * limit < mockTransactions.length
      }
    });
  })
];