'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AdminAuctionCard } from '@/components/admin/AdminAuctionCard';
import { AdminStats } from '@/components/admin/AdminStats';
import { AdminActions } from '@/components/admin/AdminActions';
import { useAdminActions } from '@/hooks/api/useAdminActions';
import { useToast } from '@/hooks/use-toast';
import { Auction } from '@/types';
import { 
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

// TODO: LOCAL_AI_WIRING: Replace with real API call
const fetchAdminAuctions = async () => {
  const response = await fetch('/api/admin/auctions');
  if (!response.ok) {
    throw new Error('Failed to fetch admin auctions');
  }
  return response.json();
};

export default function AdminPage() {
  const { toast } = useToast();
  const [selectedAuction, setSelectedAuction] = useState<string | null>(null);
  
  const { sealAuction, settleAuction, isSealing, isSettling } = useAdminActions();

  // Fetch all auctions for admin management
  const { data: auctionsResponse, isLoading, error, refetch } = useQuery({
    queryKey: ['admin', 'auctions'],
    queryFn: fetchAdminAuctions,
    staleTime: 30000,
  });

  const auctions = auctionsResponse?.data || [];

  // Filter auctions by status for admin management
  const activeAuctions = auctions.filter((a: Auction) => a.status === 'active');
  const sealableAuctions = auctions.filter((a: Auction) => 
    a.status === 'active' && new Date(a.endsAt) <= new Date()
  );
  const settleableAuctions = auctions.filter((a: Auction) => a.status === 'sealed');
  const completedAuctions = auctions.filter((a: Auction) => a.status === 'settled');

  const handleSealAuction = async (auctionId: string) => {
    try {
      await sealAuction(auctionId);
      toast({
        title: "Auction Sealed",
        description: "The auction has been successfully sealed and bidding is now closed.",
      });
      refetch();
    } catch (error) {
      toast({
        title: "Sealing Failed",
        description: "Failed to seal the auction. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSettleAuction = async (auctionId: string) => {
    try {
      await settleAuction(auctionId);
      toast({
        title: "Auction Settled",
        description: "The auction has been successfully settled and tokens distributed.",
      });
      refetch();
    } catch (error) {
      toast({
        title: "Settlement Failed",
        description: "Failed to settle the auction. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-neutral-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-96">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-primary-500 mb-2">
                Failed to Load Admin Dashboard
              </h2>
              <p className="text-secondary-500 mb-4">
                Please check your connection and try again.
              </p>
              <Button onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 lg:mb-0"
          >
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheckIcon className="h-8 w-8 text-primary-500" />
              <h1 className="text-3xl lg:text-4xl font-bold text-primary-500">
                Protocol Authority
              </h1>
            </div>
            <p className="text-lg text-secondary-500">
              Manage auction lifecycle and protocol operations
            </p>
          </motion.div>
        </div>

        {/* Admin Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <AdminStats 
            activeAuctions={activeAuctions.length}
            sealableAuctions={sealableAuctions.length}
            settleableAuctions={settleableAuctions.length}
            completedAuctions={completedAuctions.length}
            loading={isLoading}
          />
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Tabs defaultValue="sealable" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="sealable" className="flex items-center gap-2">
                <ExclamationTriangleIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Sealable</span>
                <Badge variant="secondary" className="ml-1">
                  {sealableAuctions.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="settleable" className="flex items-center gap-2">
                <ClockIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Settleable</span>
                <Badge variant="secondary" className="ml-1">
                  {settleableAuctions.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="active" className="flex items-center gap-2">
                <ClockIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Active</span>
                <Badge variant="secondary" className="ml-1">
                  {activeAuctions.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="completed" className="flex items-center gap-2">
                <CheckCircleIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Completed</span>
                <Badge variant="secondary" className="ml-1">
                  {completedAuctions.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="sealable">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />
                    Auctions Ready for Sealing
                  </CardTitle>
                  <CardDescription>
                    These auctions have ended and need to be sealed to finalize bidding.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                    </div>
                  ) : sealableAuctions.length === 0 ? (
                    <p className="text-secondary-500 text-center py-8">No auctions ready for sealing</p>
                  ) : (
                    <div className="grid gap-4">
                      {sealableAuctions.map((auction: Auction) => (
                        <AdminAuctionCard
                          key={auction.id}
                          auction={auction}
                          onSeal={() => handleSealAuction(auction.id)}
                          onSettle={() => {}}
                          isSealing={isSealing}
                          isSettling={false}
                          showSealButton={true}
                          showSettleButton={false}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settleable">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClockIcon className="h-5 w-5 text-blue-500" />
                    Auctions Ready for Settlement
                  </CardTitle>
                  <CardDescription>
                    These sealed auctions are ready for settlement and token distribution.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                    </div>
                  ) : settleableAuctions.length === 0 ? (
                    <p className="text-secondary-500 text-center py-8">No auctions ready for settlement</p>
                  ) : (
                    <div className="grid gap-4">
                      {settleableAuctions.map((auction: Auction) => (
                        <AdminAuctionCard
                          key={auction.id}
                          auction={auction}
                          onSeal={() => {}}
                          onSettle={() => handleSettleAuction(auction.id)}
                          isSealing={false}
                          isSettling={isSettling}
                          showSealButton={false}
                          showSettleButton={true}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="active">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ClockIcon className="h-5 w-5 text-green-500" />
                    Active Auctions
                  </CardTitle>
                  <CardDescription>
                    Currently running auctions with active bidding.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                    </div>
                  ) : activeAuctions.length === 0 ? (
                    <p className="text-secondary-500 text-center py-8">No active auctions</p>
                  ) : (
                    <div className="grid gap-4">
                      {activeAuctions.map((auction: Auction) => (
                        <AdminAuctionCard
                          key={auction.id}
                          auction={auction}
                          onSeal={() => {}}
                          onSettle={() => {}}
                          isSealing={false}
                          isSettling={false}
                          showSealButton={false}
                          showSettleButton={false}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="completed">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircleIcon className="h-5 w-5 text-green-500" />
                    Completed Auctions
                  </CardTitle>
                  <CardDescription>
                    Successfully settled auctions with tokens distributed.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                    </div>
                  ) : completedAuctions.length === 0 ? (
                    <p className="text-secondary-500 text-center py-8">No completed auctions</p>
                  ) : (
                    <div className="grid gap-4">
                      {completedAuctions.map((auction: Auction) => (
                        <AdminAuctionCard
                          key={auction.id}
                          auction={auction}
                          onSeal={() => {}}
                          onSettle={() => {}}
                          isSealing={false}
                          isSettling={false}
                          showSealButton={false}
                          showSettleButton={false}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Global Admin Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <AdminActions />
        </motion.div>
      </div>
    </div>
  );
}
