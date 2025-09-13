'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { useWebSocketSubscription } from '@/hooks/realtime/useWebSocket';
import { 
  TrophyIcon,
  ClockIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { Bid } from '@/types';
import { formatTimeAgo, formatAddress } from '@/lib/utils';

interface LiveBidListProps {
  auctionId: string;
  bids?: Bid[];
  loading?: boolean;
  realTimeUpdates?: boolean;
  maxItems?: number;
}

export function LiveBidList({ 
  auctionId, 
  bids = [], 
  loading = false, 
  realTimeUpdates = true,
  maxItems = 10 
}: LiveBidListProps) {
  const [liveBids, setLiveBids] = useState<Bid[]>(bids);
  const [newBidId, setNewBidId] = useState<string | null>(null);

  // Update bids when props change
  useEffect(() => {
    setLiveBids(bids);
  }, [bids]);

  // Handle real-time bid updates
  useWebSocketSubscription(
    'bid:new',
    (data: any) => {
      if (data.auctionId === auctionId) {
        const newBid: Bid = {
          id: data.id,
          auctionId: data.auctionId,
          bidderAddress: data.bidderAddress,
          bidderName: data.bidderName,
          price: data.price,
          quantity: data.quantity,
          totalAmount: data.price * data.quantity,
          timestamp: data.timestamp,
          status: 'confirmed',
          transactionSignature: data.transactionSignature
        };

        setLiveBids(prev => [newBid, ...prev].slice(0, maxItems));
        setNewBidId(newBid.id);
        
        // Clear highlight after animation
        setTimeout(() => setNewBidId(null), 2000);
      }
    },
    realTimeUpdates
  );

  const displayBids = liveBids.slice(0, maxItems);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-primary-500 mb-4">Live Bids</h3>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-20 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-16"></div>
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
        <h3 className="text-lg font-semibold text-primary-500">Live Bids</h3>
        {realTimeUpdates && (
          <div className="flex items-center space-x-2 text-sm text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live</span>
          </div>
        )}
      </div>

      {displayBids.length === 0 ? (
        <div className="text-center py-8">
          <TrophyIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-secondary-500">No bids yet</p>
          <p className="text-sm text-gray-400">Be the first to place a bid!</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          <AnimatePresence>
            {displayBids.map((bid, index) => (
              <motion.div
                key={bid.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  backgroundColor: newBidId === bid.id ? '#A27B5C20' : 'transparent'
                }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {/* Rank Badge */}
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                      ${index === 0 ? 'bg-yellow-100 text-yellow-800' : 
                        index === 1 ? 'bg-gray-100 text-gray-600' :
                        index === 2 ? 'bg-orange-100 text-orange-600' :
                        'bg-blue-50 text-blue-600'}
                    `}>
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-primary-500">
                          {bid.bidderName || formatAddress(bid.bidderAddress)}
                        </span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            bid.status === 'winning' ? 'border-green-500 text-green-700' :
                            bid.status === 'outbid' ? 'border-red-500 text-red-700' :
                            'border-gray-500 text-gray-700'
                          }`}
                        >
                          {bid.status}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-secondary-500">
                        <ClockIcon className="h-3 w-3" />
                        <span>{formatTimeAgo(bid.timestamp)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold text-primary-500">
                      ${bid.price.toFixed(3)}/kWh
                    </div>
                    <div className="text-xs text-secondary-500">
                      {bid.quantity.toLocaleString()} kWh
                    </div>
                    <div className="text-xs text-accent-500 font-medium">
                      ${bid.totalAmount.toFixed(2)} total
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* View All Bids Link */}
      {displayBids.length >= maxItems && (
        <div className="mt-4 text-center">
          <button className="text-accent-500 hover:text-accent-600 text-sm font-medium">
            View All Bids ({liveBids.length})
          </button>
        </div>
      )}
    </div>
  );
}