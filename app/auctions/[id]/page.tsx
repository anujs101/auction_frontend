'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { AuctionHero } from '@/components/auction/AuctionHero';
import { LiveBidList } from '@/components/auction/LiveBidList';
import { AuctionStats } from '@/components/auction/AuctionStats';
import { PriceChart } from '@/components/auction/PriceChart';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

// TODO: LOCAL_AI_WIRING: Replace with real API call
const fetchAuction = async (id: string) => {
  const response = await fetch(`/api/auctions/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch auction');
  }
  return response.json();
};

const fetchAuctionBids = async (id: string) => {
  const response = await fetch(`/api/auctions/${id}/bids`);
  if (!response.ok) {
    throw new Error('Failed to fetch auction bids');
  }
  return response.json();
};

interface AuctionDetailPageProps {
  params: {
    id: string;
  };
}

export default function AuctionDetailPage({ params }: AuctionDetailPageProps) {
  const { data: auctionData, isLoading: auctionLoading, error: auctionError } = useQuery({
    queryKey: ['auction', params.id],
    queryFn: () => fetchAuction(params.id),
    enabled: !!params.id,
    staleTime: 30000,
  });

  const { data: bidsData, isLoading: bidsLoading } = useQuery({
    queryKey: ['auction', params.id, 'bids'],
    queryFn: () => fetchAuctionBids(params.id),
    enabled: !!params.id,
    refetchInterval: 5000, // Refetch every 5 seconds for real-time updates
    staleTime: 5000,
  });

  if (auctionError) {
    return (
      <div className="min-h-screen bg-neutral-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary-500 mb-4">
            Auction Not Found
          </h1>
          <p className="text-secondary-500 text-lg">
            This auction doesn&apos;t exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/auctions">
              Back to Auctions
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  if (auctionLoading) {
    return (
      <div className="min-h-screen bg-neutral-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Loading skeleton */}
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="h-96 bg-gray-200 rounded mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-64 bg-gray-200 rounded mb-6"></div>
                <div className="h-48 bg-gray-200 rounded"></div>
              </div>
              <div className="h-96 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const auction = auctionData?.data;
  const bids = bidsData?.data || [];

  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Button variant="outline" asChild>
            <Link href="/auctions" className="inline-flex items-center space-x-2">
              <ArrowLeftIcon className="h-4 w-4" />
              <span>Back to Auctions</span>
            </Link>
          </Button>
        </motion.div>

        {/* Auction Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <AuctionHero
            auction={auction}
            currentPrice={auction?.currentPrice || 0}
            timeLeft={auction ? new Date(auction.endsAt).getTime() - Date.now() : 0}
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Charts and Stats */}
          <div className="lg:col-span-2 space-y-8">
            {/* Price Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <PriceChart
                auctionId={params.id}
                timeRange="24h"
              />
            </motion.div>

            {/* Auction Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AuctionStats
                auction={auction}
                bids={bids}
              />
            </motion.div>
          </div>

          {/* Right Column - Live Bids */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <LiveBidList
              auctionId={params.id}
              bids={bids}
              loading={bidsLoading}
              realTimeUpdates={true}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}