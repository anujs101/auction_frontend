'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Auction, Bid, BidFormData, ApiResponse } from '@/types';

// TODO: LOCAL_AI_WIRING: Replace with real API client
const fetchAuction = async (id: string): Promise<ApiResponse<Auction>> => {
  const response = await fetch(`/api/auctions/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch auction');
  }
  return response.json();
};

const fetchAuctionBids = async (id: string): Promise<ApiResponse<Bid[]>> => {
  const response = await fetch(`/api/auctions/${id}/bids`);
  if (!response.ok) {
    throw new Error('Failed to fetch auction bids');
  }
  return response.json();
};

const placeBid = async (auctionId: string, bidData: Omit<BidFormData, 'auctionId'>): Promise<ApiResponse<Bid>> => {
  // TODO: LOCAL_AI_WIRING: Implement real transaction flow
  // Step 1: Prepare transaction
  const prepareResponse = await fetch('/api/transactions/prepare', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'bid',
      auctionId,
      ...bidData
    })
  });
  
  if (!prepareResponse.ok) {
    throw new Error('Failed to prepare bid transaction');
  }
  
  const { data: preparedTx } = await prepareResponse.json();
  
  // Step 2: Sign transaction (wallet integration needed)
  // TODO: LOCAL_AI_WIRING: Prompt wallet to sign preparedTx.transaction
  console.log('Would sign transaction:', preparedTx);
  
  // Step 3: Submit signed transaction
  const submitResponse = await fetch(`/api/auctions/${auctionId}/bid`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...bidData,
      signedTransaction: 'mock_signed_transaction'
    })
  });
  
  if (!submitResponse.ok) {
    throw new Error('Failed to submit bid');
  }
  
  return submitResponse.json();
};

export const useAuction = (id: string) => {
  return useQuery({
    queryKey: ['auction', id],
    queryFn: () => fetchAuction(id),
    enabled: !!id,
    staleTime: 30000, // 30 seconds
  });
};

export const useAuctionBids = (id: string) => {
  return useQuery({
    queryKey: ['auction', id, 'bids'],
    queryFn: () => fetchAuctionBids(id),
    enabled: !!id,
    refetchInterval: 5000, // Refetch every 5 seconds for real-time updates
    staleTime: 5000,
  });
};

export const usePlaceBid = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ auctionId, ...bidData }: BidFormData) => 
      placeBid(auctionId, bidData),
    onSuccess: (data, variables) => {
      // Invalidate and refetch auction data
      queryClient.invalidateQueries({ queryKey: ['auction', variables.auctionId] });
      queryClient.invalidateQueries({ queryKey: ['auction', variables.auctionId, 'bids'] });
      queryClient.invalidateQueries({ queryKey: ['auctions'] });
      
      // TODO: LOCAL_AI_WIRING: Listen for transaction confirmation via WebSocket
      console.log('Bid placed successfully:', data);
    },
    onError: (error) => {
      console.error('Failed to place bid:', error);
    }
  });
};