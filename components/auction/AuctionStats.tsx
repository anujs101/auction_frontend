'use client';

import { motion } from 'framer-motion';
import { 
  ChartBarIcon,
  BoltIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ClockIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';
import { Auction, Bid } from '@/types';

interface AuctionStatsProps {
  auction: Auction;
  bids: Bid[];
}

export function AuctionStats({ auction, bids }: AuctionStatsProps) {
  const totalVolume = bids.reduce((sum, bid) => sum + bid.totalAmount, 0);
  const averageBidSize = bids.length > 0 ? totalVolume / bids.length : 0;
  const uniqueBidders = new Set(bids.map(bid => bid.bidderAddress)).size;
  
  const timeRemaining = new Date(auction.endsAt).getTime() - Date.now();
  const totalDuration = new Date(auction.endsAt).getTime() - new Date(auction.startsAt).getTime();
  const progressPercentage = Math.max(0, Math.min(100, ((totalDuration - timeRemaining) / totalDuration) * 100));

  const stats = [
    {
      icon: CurrencyDollarIcon,
      label: 'Total Volume',
      value: `$${totalVolume.toFixed(2)}`,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: TrophyIcon,
      label: 'Total Bids',
      value: bids.length.toString(),
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: UserGroupIcon,
      label: 'Unique Bidders',
      value: uniqueBidders.toString(),
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: ChartBarIcon,
      label: 'Avg Bid Size',
      value: `$${averageBidSize.toFixed(2)}`,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: BoltIcon,
      label: 'Energy Supply',
      value: `${auction.totalSupply.toLocaleString()} kWh`,
      color: 'text-accent-500',
      bgColor: 'bg-accent-50'
    },
    {
      icon: CurrencyDollarIcon,
      label: 'Min Bid',
      value: `$${auction.minimumBid.toFixed(3)}/kWh`,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-primary-500 mb-6">Auction Statistics</h3>
      
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-secondary-500 mb-2">
          <span>Auction Progress</span>
          <span>{progressPercentage.toFixed(1)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div 
            className="bg-accent-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-lg border border-gray-100 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <div className={`text-lg font-bold ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-secondary-500">
                    {stat.label}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Additional Details */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-secondary-500">Started:</span>
            <span className="ml-2 font-medium text-primary-500">
              {new Date(auction.startsAt).toLocaleDateString()} at{' '}
              {new Date(auction.startsAt).toLocaleTimeString()}
            </span>
          </div>
          <div>
            <span className="text-secondary-500">Ends:</span>
            <span className="ml-2 font-medium text-primary-500">
              {new Date(auction.endsAt).toLocaleDateString()} at{' '}
              {new Date(auction.endsAt).toLocaleTimeString()}
            </span>
          </div>
          <div>
            <span className="text-secondary-500">Current Price:</span>
            <span className="ml-2 font-bold text-accent-500">
              ${auction.currentPrice.toFixed(3)}/kWh
            </span>
          </div>
          <div>
            <span className="text-secondary-500">Top Bid:</span>
            <span className="ml-2 font-bold text-green-600">
              ${auction.topBid.toFixed(3)}/kWh
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}