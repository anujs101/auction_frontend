'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Timer } from './Timer';
import { BidModal } from './BidModal';
import { 
  BoltIcon,
  MapPinIcon,
  UserIcon,
  TrophyIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { Auction } from '@/types';
import { cn } from '@/lib/utils';

interface AuctionHeroProps {
  auction: Auction;
  currentPrice: number;
  timeLeft: number;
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

export function AuctionHero({ auction, currentPrice, timeLeft }: AuctionHeroProps) {
  const [isBidModalOpen, setIsBidModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleBidSubmit = async (bidData: any) => {
    // TODO: LOCAL_AI_WIRING: Implement actual bid submission
    console.log('Submitting bid:', bidData);
    setIsBidModalOpen(false);
  };

  const isActive = auction.status === 'active';
  const isEndingSoon = timeLeft < 60 * 60 * 1000; // Less than 1 hour

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Section */}
          <div className="relative h-64 lg:h-96">
            {!imageError ? (
              <Image
                src={auction.image}
                alt={auction.title}
                fill
                className="object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <BoltIcon className="h-16 w-16 text-gray-400" />
              </div>
            )}
            
            {/* Status and Energy Type Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <Badge 
                variant="secondary"
                className={cn("border", statusColors[auction.status])}
              >
                {auction.status.charAt(0).toUpperCase() + auction.status.slice(1)}
              </Badge>
              <Badge 
                variant="secondary"
                className={cn("border", energyTypeColors[auction.energyType])}
              >
                {auction.energyType.charAt(0).toUpperCase() + auction.energyType.slice(1)}
              </Badge>
            </div>

            {/* Ending Soon Indicator */}
            {isActive && isEndingSoon && (
              <div className="absolute bottom-4 right-4">
                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium animate-pulse-accent">
                  Ending Soon
                </div>
              </div>
            )}
          </div>

          {/* Content Section */}
          <div className="p-6 lg:p-8">
            {/* Title and Description */}
            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-primary-500 mb-3">
                {auction.title}
              </h1>
              <p className="text-secondary-500 text-lg leading-relaxed">
                {auction.description}
              </p>
            </div>

            {/* Organizer and Location */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-secondary-500">
              <div className="flex items-center space-x-2">
                <UserIcon className="h-4 w-4" />
                <span>{auction.organizerName}</span>
              </div>
              {auction.location && (
                <div className="flex items-center space-x-2">
                  <MapPinIcon className="h-4 w-4" />
                  <span>{auction.location}</span>
                </div>
              )}
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <div className="text-3xl font-bold text-primary-500">
                  ${currentPrice.toFixed(3)}
                </div>
                <div className="text-sm text-secondary-500">
                  Current Price (per kWh)
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-500">
                  {auction.totalSupply.toLocaleString()}
                </div>
                <div className="text-sm text-secondary-500">
                  Total Supply (kWh)
                </div>
              </div>
            </div>

            {/* Bids and Timer */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-1">
                <TrophyIcon className="h-5 w-5 text-accent-500" />
                <span className="text-secondary-500">
                  {auction.totalBids} bid{auction.totalBids !== 1 ? 's' : ''}
                </span>
              </div>
              
              {isActive && (
                <Timer 
                  endTime={new Date(auction.endsAt)} 
                  size="md"
                />
              )}
            </div>

            {/* Certifications */}
            {auction.certifications && auction.certifications.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <ShieldCheckIcon className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-secondary-500">Certifications</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {auction.certifications.map((cert) => (
                    <Badge key={cert} variant="outline" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Sustainability Score */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-secondary-500">Sustainability Score</span>
                <span className="font-medium text-green-600">
                  {auction.sustainabilityScore}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-green-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${auction.sustainabilityScore}%` }}
                ></div>
              </div>
            </div>

            {/* Action Button */}
            {isActive && (
              <Button
                onClick={() => setIsBidModalOpen(true)}
                className="w-full btn-accent text-lg py-3"
                size="lg"
              >
                Place Bid
              </Button>
            )}
          </div>
        </div>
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