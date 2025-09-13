'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrophyIcon,
  ClockIcon,
  BoltIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import { Bid } from '@/types';
import { formatTimeAgo } from '@/lib/utils';
import Link from 'next/link';

interface MyBidsSectionProps {
  bids: Bid[];
  loading?: boolean;
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
  outbid: 'bg-red-100 text-red-800 border-red-200',
  winning: 'bg-green-100 text-green-800 border-green-200',
  won: 'bg-purple-100 text-purple-800 border-purple-200',
  lost: 'bg-gray-100 text-gray-800 border-gray-200'
};

export function MyBidsSection({ bids, loading }: MyBidsSectionProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-primary-500 mb-4">My Bids</h3>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-24"></div>
                  </div>
                </div>
                <div className="h-6 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-primary-500">My Bids</h3>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/bids">View All</Link>
        </Button>
      </div>

      {bids.length === 0 ? (
        <div className="text-center py-8">
          <TrophyIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-secondary-500 mb-2">No active bids</p>
          <p className="text-sm text-gray-400 mb-4">
            Start bidding on energy auctions to see them here
          </p>
          <Button asChild className="btn-accent">
            <Link href="/auctions">Browse Auctions</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {bids.slice(0, 5).map((bid, index) => (
            <motion.div
              key={bid.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-accent-100 rounded-lg">
                    <BoltIcon className="h-6 w-6 text-accent-500" />
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-primary-500">
                        Auction #{bid.auctionId.slice(-6)}
                      </span>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${statusColors[bid.status]}`}
                      >
                        {bid.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-secondary-500">
                      <span>${bid.price.toFixed(3)}/kWh</span>
                      <span>{bid.quantity.toLocaleString()} kWh</span>
                      <div className="flex items-center space-x-1">
                        <ClockIcon className="h-3 w-3" />
                        <span>{formatTimeAgo(bid.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="font-bold text-primary-500">
                      ${bid.totalAmount.toFixed(2)}
                    </div>
                    <div className="text-xs text-secondary-500">
                      Total Bid
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/auctions/${bid.auctionId}`}>
                      <EyeIcon className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}