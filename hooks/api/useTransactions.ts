'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { Transaction, ApiResponse } from '@/types';

// TODO: LOCAL_AI_WIRING: Replace with real API client and wallet integration
const prepareTransaction = async (type: string, data: any): Promise<ApiResponse<any>> => {
  const response = await fetch('/api/transactions/prepare', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, ...data })
  });
  
  if (!response.ok) {
    throw new Error('Failed to prepare transaction');
  }
  
  return response.json();
};

const submitTransaction = async (signedTransaction: string): Promise<ApiResponse<{ signature: string; status: string }>> => {
  const response = await fetch('/api/transactions/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ signedTransaction })
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit transaction');
  }
  
  return response.json();
};

const fetchTransactionStatus = async (signature: string): Promise<ApiResponse<Transaction>> => {
  const response = await fetch(`/api/transactions/${signature}`);
  if (!response.ok) {
    throw new Error('Failed to fetch transaction status');
  }
  return response.json();
};

export const usePrepareTransaction = () => {
  return useMutation({
    mutationFn: ({ type, data }: { type: string; data: any }) => 
      prepareTransaction(type, data),
    onError: (error) => {
      console.error('Failed to prepare transaction:', error);
    }
  });
};

export const useSubmitTransaction = () => {
  return useMutation({
    mutationFn: submitTransaction,
    onError: (error) => {
      console.error('Failed to submit transaction:', error);
    }
  });
};

export const useTransactionStatus = (signature: string, enabled: boolean = true) => {
  return useQuery<ApiResponse<Transaction>>({
    queryKey: ['transaction', signature],
    queryFn: () => fetchTransactionStatus(signature),
    enabled: enabled && !!signature,
    refetchInterval: (query) => {
      // Type assertion for the query data - this is the correct way to handle React Query's callback
      const queryData = query as { data?: ApiResponse<Transaction> };
      const status = queryData.data?.data?.status;
      return status === 'pending' ? 2000 : false;
    },
    staleTime: 1000,
  });
};

export const useTransactions = () => {
  // TODO: LOCAL_AI_WIRING: Implement complete transaction workflow
  const prepareTransactionMutation = usePrepareTransaction();
  const submitTransactionMutation = useSubmitTransaction();
  
  const executeTransaction = async (type: string, data: any) => {
    try {
      // Step 1: Prepare transaction
      const preparedTx = await prepareTransactionMutation.mutateAsync({ type, data });
      
      // Step 2: Sign transaction with wallet
      // TODO: LOCAL_AI_WIRING: Integrate with actual wallet signing
      console.log('Would prompt wallet to sign:', preparedTx.data.transaction);
      const signedTransaction = 'mock_signed_' + preparedTx.data.transaction;
      
      // Step 3: Submit signed transaction
      const result = await submitTransactionMutation.mutateAsync(signedTransaction);
      
      return result;
    } catch (error) {
      console.error('Transaction execution failed:', error);
      throw error;
    }
  };
  
  return {
    executeTransaction,
    isExecuting: prepareTransactionMutation.isPending || submitTransactionMutation.isPending,
    error: prepareTransactionMutation.error || submitTransactionMutation.error
  };
};