'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Timer } from './Timer';
import { BidModal } from './BidModal';
import { 
  ClockIcon, 
  BoltIcon,
  MapPinIcon,
  UserIcon,
  TrophyIcon
} from '@heroicons/react/24/outline';
import { Auction } from '@/types';
import { cn } from '@/lib/utils';

interface AuctionCardProps {
  auction: Auction;
  showBidButton?: boolean;
  onBidClick?: (auctionId: string) => void;
  variant?: 'compact' | 'detailed';
  className?: string;
}

const energyTypeColors = {
  solar: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  wind: 'bg-blue-100 text-blue-800 border-blue-200',
  hydro: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  geothermal: 'bg-orange-100 text-orange-800 border-orange-200',
  biomass: 'bg-green-100 text-green-800 border-green-200'
};

const statusColors = {
  upcoming: 'bg-gray-100 text-gray-800 border-gray-200',
  active: 'bg-green-100 text-green-800 border-green-200',
  sealed: 'bg-blue-100 text-blue-800 border-blue-200',
  ended: 'bg-red-100 text-red-800 border-red-200',
  settled: 'bg-purple-100 text-purple-800 border-purple-200'
};

export function AuctionCard({ 
  auction, 
  showBidButton = false, 
  onBidClick,
  variant = 'compact',
  className 
}: AuctionCardProps) {
  const [isBidModalOpen, setIsBidModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleBidClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (onBidClick) {
      onBidClick(auction.id);
    } else {
      setIsBidModalOpen(true);
    }
  };

  const handleBidSubmit = async (bidData: any) => {
    // TODO: LOCAL_AI_WIRING: Implement actual bid submission
    console.log('Submitting bid:', bidData);
    setIsBidModalOpen(false);
  };

  const isActive = auction.status === 'active';
  const timeLeft = new Date(auction.endsAt).getTime() - Date.now();
  const isEndingSoon = timeLeft < 60 * 60 * 1000; // Less than 1 hour

  return (
    <>
      <motion.div
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={cn("auction-card group cursor-pointer", className)}
      >
        <Link href={`/auctions/${auction.id}`} className="block">
          {/* Image */}
          <div className="relative w-full h-48 lg:h-56 overflow-hidden rounded-t-xl">
            {!imageError ? (
              <Image
                src={auction.image}
                alt={auction.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <BoltIcon className="h-12 w-12 text-gray-400" />
              </div>
            )}
            
            {/* Status badge */}
            <div className="absolute top-3 left-3">
              <Badge 
                variant="secondary"
                className={cn("border", statusColors[auction.status])}
              >
                {auction.status.charAt(0).toUpperCase() + auction.status.slice(1)}
              </Badge>
            </div>
            
            {/* Energy type badge */}
            <div className="absolute top-3 right-3">
              <Badge 
                variant="secondary"
                className={cn("border", energyTypeColors[auction.energyType])}
              >
                {auction.energyType.charAt(0).toUpperCase() + auction.energyType.slice(1)}
              </Badge>
            </div>

            {/* Ending soon indicator */}
            {isActive && isEndingSoon && (
              <div className="absolute bottom-3 right-3">
                <div className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium animate-pulse-accent">
                  Ending Soon
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4 lg:p-6">
            {/* Header */}
            <div className="mb-3">
              <h3 className="text-lg lg:text-xl font-bold text-primary-500 line-clamp-2 group-hover:text-accent-500 transition-colors">
                {auction.title}
              </h3>
              {variant === 'detailed' && (
                <p className="text-secondary-500 text-sm mt-1 line-clamp-2">
                  {auction.description}
                </p>
              )}
            </div>

            {/* Organizer and location */}
            <div className="flex items-center justify-between text-sm text-secondary-500 mb-4">
              <div className="flex items-center space-x-1">
                <UserIcon className="h-4 w-4" />
                <span>{auction.organizerName}</span>
              </div>
              {auction.location && (
                <div className="flex items-center space-x-1">
                  <MapPinIcon className="h-4 w-4" />
                  <span>{auction.location}</span>
                </div>
              )}
            </div>

            {/* Key metrics */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-2xl font-bold text-primary-500">
                  ${auction.currentPrice.toFixed(3)}
                </div>
                <div className="text-xs text-secondary-500">
                  Current Price (per kWh)
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent-500">
                  {auction.totalSupply.toLocaleString()}
                </div>
                <div className="text-xs text-secondary-500">
                  Total Supply (kWh)
                </div>
              </div>
            </div>

            {/* Bids and timer */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <TrophyIcon className="h-4 w-4 text-accent-500" />
                  <span className="text-secondary-500">
                    {auction.totalBids} bid{auction.totalBids !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
              
              {isActive && (
                <div className="flex items-center space-x-1 text-sm">
                  <ClockIcon className="h-4 w-4 text-secondary-500" />
                  <Timer 
                    endTime={new Date(auction.endsAt)} 
                    size="sm"
                  />
                </div>
              )}
            </div>

            {/* Sustainability score */}
            {variant === 'detailed' && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-secondary-500">Sustainability Score</span>
                  <span className="font-medium text-green-600">
                    {auction.sustainabilityScore}/100
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div 
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${auction.sustainabilityScore}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Action button */}
            {showBidButton && isActive && (
              <Button
                onClick={handleBidClick}
                className="w-full btn-accent"
                size="sm"
              >
                Place Bid
              </Button>
            )}
          </div>
        </Link>
      </motion.div>

      {/* Bid Modal */}
      <BidModal
        auction={auction}
        isOpen={isBidModalOpen}
        onClose={() => setIsBidModalOpen(false)}
        onSubmit={handleBidSubmit}
        userBalance={1000} // TODO: LOCAL_AI_WIRING: Get actual user balance
      />
    </>
  );
}