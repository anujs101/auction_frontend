'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BoltIcon,
  CalendarIcon,
  EyeIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { Auction } from '@/types';
import { formatTimeAgo } from '@/lib/utils';
import Link from 'next/link';

interface MyAuctionsSectionProps {
  auctions: Auction[];
  loading?: boolean;
}

const energyTypeColors = {
  solar: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  wind: 'bg-blue-100 text-blue-800 border-blue-200',
  hydro: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  geothermal: 'bg-orange-100 text-orange-800 border-orange-200',
  biomass: 'bg-green-100 text-green-800 border-green-200'
};

export function MyAuctionsSection({ auctions, loading }: MyAuctionsSectionProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-primary-500 mb-4">Won Auctions</h3>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-40 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-32"></div>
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
        <h3 className="text-lg font-semibold text-primary-500">Won Auctions</h3>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/auctions">View All</Link>
        </Button>
      </div>

      {auctions.length === 0 ? (
        <div className="text-center py-8">
          <CheckCircleIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-secondary-500 mb-2">No won auctions yet</p>
          <p className="text-sm text-gray-400 mb-4">
            Win your first auction to see energy tokens here
          </p>
          <Button asChild className="btn-accent">
            <Link href="/auctions">Browse Auctions</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {auctions.slice(0, 5).map((auction, index) => (
            <motion.div
              key={auction.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <BoltIcon className="h-6 w-6 text-green-600" />
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-primary-500">
                        {auction.title}
                      </span>
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${energyTypeColors[auction.energyType]}`}
                      >
                        {auction.energyType}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-secondary-500">
                      <span>{auction.totalSupply.toLocaleString()} kWh</span>
                      <span>${auction.currentPrice.toFixed(3)}/kWh</span>
                      <div className="flex items-center space-x-1">
                        <CalendarIcon className="h-3 w-3" />
                        <span>{formatTimeAgo(auction.endsAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="font-bold text-green-600">
                      ${(auction.totalSupply * auction.currentPrice).toFixed(2)}
                    </div>
                    <div className="text-xs text-secondary-500">
                      Total Value
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/auctions/${auction.id}`}>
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