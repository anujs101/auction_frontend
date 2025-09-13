import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface SealAuctionResponse {
  success: boolean;
  message: string;
  data?: {
    auctionId: string;
    clearingPrice: number;
    totalVolume: number;
    winningBids: number;
  };
}

interface SettleAuctionResponse {
  success: boolean;
  message: string;
  data?: {
    auctionId: string;
    tokensDistributed: number;
    proceedsDistributed: number;
    settlementTransactions: string[];
  };
}

// TODO: LOCAL_AI_WIRING: Replace with real API calls
const sealAuctionApi = async (auctionId: string): Promise<SealAuctionResponse> => {
  const response = await fetch(`/api/admin/auctions/${auctionId}/seal`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to seal auction');
  }

  return response.json();
};

const settleAuctionApi = async (auctionId: string): Promise<SettleAuctionResponse> => {
  const response = await fetch(`/api/admin/auctions/${auctionId}/settle`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to settle auction');
  }

  return response.json();
};

const updateProtocolFeesApi = async (feeData: { protocolFee: number }): Promise<any> => {
  const response = await fetch('/api/admin/protocol/fees', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(feeData),
  });

  if (!response.ok) {
    throw new Error('Failed to update protocol fees');
  }

  return response.json();
};

const emergencyPauseApi = async (): Promise<any> => {
  const response = await fetch('/api/admin/protocol/emergency-pause', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to activate emergency pause');
  }

  return response.json();
};

export function useAdminActions() {
  const queryClient = useQueryClient();
  const [isSealing, setIsSealing] = useState(false);
  const [isSettling, setIsSettling] = useState(false);

  // Seal auction mutation
  const sealMutation = useMutation({
    mutationFn: sealAuctionApi,
    onSuccess: (data, auctionId) => {
      // Invalidate and refetch admin auctions
      queryClient.invalidateQueries({ queryKey: ['admin', 'auctions'] });
      queryClient.invalidateQueries({ queryKey: ['auctions'] });
      queryClient.invalidateQueries({ queryKey: ['auction', auctionId] });
    },
    onError: (error) => {
      console.error('Seal auction error:', error);
    },
  });

  // Settle auction mutation
  const settleMutation = useMutation({
    mutationFn: settleAuctionApi,
    onSuccess: (data, auctionId) => {
      // Invalidate and refetch admin auctions
      queryClient.invalidateQueries({ queryKey: ['admin', 'auctions'] });
      queryClient.invalidateQueries({ queryKey: ['auctions'] });
      queryClient.invalidateQueries({ queryKey: ['auction', auctionId] });
      queryClient.invalidateQueries({ queryKey: ['user-portfolio'] });
    },
    onError: (error) => {
      console.error('Settle auction error:', error);
    },
  });

  // Update protocol fees mutation
  const updateFeesMutation = useMutation({
    mutationFn: updateProtocolFeesApi,
    onSuccess: () => {
      // Invalidate protocol stats
      queryClient.invalidateQueries({ queryKey: ['admin', 'protocol-stats'] });
    },
    onError: (error) => {
      console.error('Update fees error:', error);
    },
  });

  // Emergency pause mutation
  const emergencyPauseMutation = useMutation({
    mutationFn: emergencyPauseApi,
    onSuccess: () => {
      // Invalidate all auction-related queries
      queryClient.invalidateQueries({ queryKey: ['auctions'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
    onError: (error) => {
      console.error('Emergency pause error:', error);
    },
  });

  const sealAuction = async (auctionId: string) => {
    setIsSealing(true);
    try {
      const result = await sealMutation.mutateAsync(auctionId);
      return result;
    } finally {
      setIsSealing(false);
    }
  };

  const settleAuction = async (auctionId: string) => {
    setIsSettling(true);
    try {
      const result = await settleMutation.mutateAsync(auctionId);
      return result;
    } finally {
      setIsSettling(false);
    }
  };

  const updateProtocolFees = async (feeData: { protocolFee: number }) => {
    return updateFeesMutation.mutateAsync(feeData);
  };

  const emergencyPause = async () => {
    return emergencyPauseMutation.mutateAsync();
  };

  return {
    // Actions
    sealAuction,
    settleAuction,
    updateProtocolFees,
    emergencyPause,

    // Loading states
    isSealing,
    isSettling,
    isUpdatingFees: updateFeesMutation.isPending,
    isEmergencyPausing: emergencyPauseMutation.isPending,

    // Error states
    sealError: sealMutation.error,
    settleError: settleMutation.error,
    updateFeesError: updateFeesMutation.error,
    emergencyPauseError: emergencyPauseMutation.error,

    // Success states
    sealSuccess: sealMutation.isSuccess,
    settleSuccess: settleMutation.isSuccess,
    updateFeesSuccess: updateFeesMutation.isSuccess,
    emergencyPauseSuccess: emergencyPauseMutation.isSuccess,
  };
}
