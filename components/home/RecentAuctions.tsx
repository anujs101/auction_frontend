'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AuctionCard } from '@/components/auction/AuctionCard';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// TODO: LOCAL_AI_WIRING: Replace with real API endpoint
const fetchRecentAuctions = async () => {
  // Mock API call - replace with real endpoint /api/auctions?limit=3&sort=recent
  await new Promise(resolve => setTimeout(resolve, 600));
  return [
    {
      id: 'auction-1',
      title: 'Solar Energy Farm - Texas',
      description: 'High-efficiency solar panels generating clean energy in Texas',
      organizerId: 'org-1',
      organizerName: 'GreenTech Solar',
      energyType: 'solar' as const,
      totalSupply: 10000,
      minimumBid: 0.045,
      currentPrice: 0.052,
      totalBids: 23,
      topBid: 0.055,
      status: 'active' as const,
      startsAt: '2024-01-15T10:00:00Z',
      endsAt: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(), // 5 hours from now
      createdAt: '2024-01-14T15:30:00Z',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      location: 'Austin, TX',
      certifications: ['REC', 'Green-e'],
      sustainabilityScore: 95
    },
    {
      id: 'auction-2',
      title: 'Wind Power Station - California',
      description: 'Offshore wind turbines producing sustainable energy',
      organizerId: 'org-2',
      organizerName: 'Pacific Wind Co',
      energyType: 'wind' as const,
      totalSupply: 8500,
      minimumBid: 0.038,
      currentPrice: 0.041,
      totalBids: 18,
      topBid: 0.043,
      status: 'active' as const,
      startsAt: '2024-01-15T08:00:00Z',
      endsAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(), // 12 hours from now
      createdAt: '2024-01-14T12:00:00Z',
      image: 'https://images.pexels.com/photos/1556796/pexels-photo-1556796.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      location: 'San Francisco Bay, CA',
      certifications: ['REC', 'WREGIS'],
      sustainabilityScore: 92
    },
    {
      id: 'auction-3',
      title: 'Hydroelectric Plant - Oregon',
      description: 'Small-scale hydro facility with consistent generation',
      organizerId: 'org-3',
      organizerName: 'River Power LLC',
      energyType: 'hydro' as const,
      totalSupply: 6000,
      minimumBid: 0.035,
      currentPrice: 0.037,
      totalBids: 12,
      topBid: 0.039,
      status: 'active' as const,
      startsAt: '2024-01-15T12:00:00Z',
      endsAt: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), // 8 hours from now
      createdAt: '2024-01-14T18:00:00Z',
      image: 'https://images.pexels.com/photos/2166/flight-landscape-nature-water.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      location: 'Portland, OR',
      certifications: ['REC', 'Low Impact Hydro'],
      sustainabilityScore: 88
    }
  ];
};

export function RecentAuctions() {
  const { data: auctions, isLoading, error } = useQuery({
    queryKey: ['recent-auctions'],
    queryFn: fetchRecentAuctions,
  });

  if (error) {
    return (
      <section className="bg-neutral-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red-600">Failed to load recent auctions</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-neutral-100 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-bold text-primary-500"
          >
            Active Auctions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-xl text-secondary-500"
          >
            Discover and bid on renewable energy from verified producers
          </motion.p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="animate-pulse">
                  <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 w-3/4"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-8 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {auctions?.map((auction, index) => (
              <motion.div
                key={auction.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <AuctionCard
                  auction={auction}
                  showBidButton
                  variant="detailed"
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button 
            asChild
            size="lg"
            className="btn-primary text-lg px-8 py-4"
          >
            <Link href="/auctions" className="inline-flex items-center space-x-2">
              <span>View All Auctions</span>
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}