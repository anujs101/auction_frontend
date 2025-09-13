'use client';

import { useQuery } from '@tanstack/react-query';
import { AuctionFilters, PaginatedResponse, Auction } from '@/types';

// TODO: LOCAL_AI_WIRING: Replace with real API client
const fetchAuctions = async (filters?: AuctionFilters & { page?: number; limit?: number }): Promise<PaginatedResponse<Auction>> => {
  const params = new URLSearchParams();
  
  if (filters?.page) params.append('page', filters.page.toString());
  if (filters?.limit) params.append('limit', filters.limit.toString());
  if (filters?.status?.length) params.append('status', filters.status.join(','));
  if (filters?.energyType?.length) params.append('energyType', filters.energyType.join(','));
  if (filters?.sortBy) params.append('sortBy', filters.sortBy);
  if (filters?.sortOrder) params.append('sortOrder', filters.sortOrder);
  if (filters?.search) params.append('search', filters.search);
  
  const response = await fetch(`/api/auctions?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch auctions');
  }
  
  return response.json();
};

export const useAuctions = (filters?: AuctionFilters & { page?: number; limit?: number }) => {
  return useQuery({
    queryKey: ['auctions', filters],
    queryFn: () => fetchAuctions(filters),
    staleTime: 30000, // 30 seconds
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useRecentAuctions = (limit: number = 3) => {
  return useQuery({
    queryKey: ['auctions', 'recent', limit],
    queryFn: () => fetchAuctions({ 
      limit, 
      sortBy: 'created', 
      sortOrder: 'desc',
      status: ['active', 'upcoming']
    }),
    staleTime: 60000, // 1 minute
  });
};

export const useActiveAuctions = () => {
  return useQuery({
    queryKey: ['auctions', 'active'],
    queryFn: () => fetchAuctions({ 
      status: ['active'], 
      sortBy: 'endTime', 
      sortOrder: 'asc' 
    }),
    refetchInterval: 30000, // Refetch every 30 seconds for active auctions
    staleTime: 30000,
  });
};