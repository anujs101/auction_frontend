import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Timer } from '@/components/auction/Timer';
import { 
  ClockIcon, 
  BoltIcon,
  MapPinIcon,
  UserIcon,
  TrophyIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { Auction } from '@/types';
import { cn } from '@/lib/utils';

interface AdminAuctionCardProps {
  auction: Auction;
  onSeal: () => void;
  onSettle: () => void;
  isSealing: boolean;
  isSettling: boolean;
  showSealButton: boolean;
  showSettleButton: boolean;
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

export function AdminAuctionCard({
  auction,
  onSeal,
  onSettle,
  isSealing,
  isSettling,
  showSealButton,
  showSettleButton,
  className
}: AdminAuctionCardProps) {
  const isEnded = new Date(auction.endsAt) <= new Date();
  const timeLeft = new Date(auction.endsAt).getTime() - new Date().getTime();

  return (
    <div className={cn(
      "bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200",
      className
    )}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={cn("text-xs font-medium border", energyTypeColors[auction.energyType])}>
                {auction.energyType}
              </Badge>
              <Badge className={cn("text-xs font-medium border", statusColors[auction.status])}>
                {auction.status}
              </Badge>
            </div>
            
            <Link 
              href={`/auctions/${auction.id}`}
              className="block hover:text-primary-600 transition-colors"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {auction.title}
              </h3>
            </Link>
            
            <p className="text-sm text-secondary-500 line-clamp-2 mb-3">
              {auction.description}
            </p>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-secondary-500">
                <UserIcon className="h-4 w-4" />
                <span>{auction.organizerName}</span>
              </div>
              
              {auction.location && (
                <div className="flex items-center gap-2 text-secondary-500">
                  <MapPinIcon className="h-4 w-4" />
                  <span>{auction.location}</span>
                </div>
              )}
              
              <div className="flex items-center gap-2 text-secondary-500">
                <BoltIcon className="h-4 w-4" />
                <span>{auction.totalSupply.toLocaleString()} kWh</span>
              </div>
              
              <div className="flex items-center gap-2 text-secondary-500">
                <TrophyIcon className="h-4 w-4" />
                <span>${auction.currentPrice.toFixed(3)}/kWh</span>
              </div>
            </div>
          </div>

          {auction.image && (
            <div className="ml-4 flex-shrink-0">
              <Image
                src={auction.image}
                alt={auction.title}
                width={80}
                height={80}
                className="rounded-lg object-cover"
              />
            </div>
          )}
        </div>

        {/* Timer and Status */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <ClockIcon className="h-4 w-4 text-secondary-500" />
            {auction.status === 'active' && !isEnded ? (
              <Timer endTime={new Date(auction.endsAt)} />
            ) : auction.status === 'active' && isEnded ? (
              <span className="text-sm text-orange-600 font-medium">Ended - Ready to Seal</span>
            ) : auction.status === 'sealed' ? (
              <span className="text-sm text-blue-600 font-medium">Sealed - Ready to Settle</span>
            ) : auction.status === 'settled' ? (
              <span className="text-sm text-green-600 font-medium">Completed</span>
            ) : (
              <span className="text-sm text-secondary-500">
                {auction.status === 'upcoming' ? 'Starts' : 'Ended'}: {new Date(auction.startsAt).toLocaleDateString()}
              </span>
            )}
          </div>

          <div className="text-right">
            <div className="text-sm text-secondary-500">Total Bids</div>
            <div className="font-semibold text-primary-500">{auction.totalBids}</div>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Link href={`/auctions/${auction.id}`}>
              <Button variant="outline" size="sm">
                View Details
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {showSealButton && (
              <Button
                onClick={onSeal}
                disabled={isSealing}
                size="sm"
                className="bg-orange-500 hover:bg-orange-600 text-white"
              >
                {isSealing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Sealing...
                  </>
                ) : (
                  <>
                    <ExclamationTriangleIcon className="h-4 w-4 mr-2" />
                    Seal Auction
                  </>
                )}
              </Button>
            )}

            {showSettleButton && (
              <Button
                onClick={onSettle}
                disabled={isSettling}
                size="sm"
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                {isSettling ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Settling...
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="h-4 w-4 mr-2" />
                    Settle Auction
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
