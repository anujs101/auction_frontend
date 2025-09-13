'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { BalanceCards } from '@/components/dashboard/BalanceCards';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { MyBidsSection } from '@/components/dashboard/MyBidsSection';
import { MyAuctionsSection } from '@/components/dashboard/MyAuctionsSection';
import { QuickActions } from '@/components/dashboard/QuickActions';

// TODO: LOCAL_AI_WIRING: Replace with real API calls
const fetchUserPortfolio = async () => {
  const response = await fetch('/api/user/portfolio');
  if (!response.ok) {
    throw new Error('Failed to fetch user portfolio');
  }
  return response.json();
};

const fetchUserActivity = async () => {
  const response = await fetch('/api/user/activity');
  if (!response.ok) {
    throw new Error('Failed to fetch user activity');
  }
  return response.json();
};

export default function DashboardPage() {
  const { data: portfolioData, isLoading: portfolioLoading, error: portfolioError } = useQuery({
    queryKey: ['user-portfolio'],
    queryFn: fetchUserPortfolio,
    staleTime: 30000,
  });

  const { data: activityData, isLoading: activityLoading } = useQuery({
    queryKey: ['user-activity'],
    queryFn: fetchUserActivity,
    staleTime: 60000,
  });

  if (portfolioError) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-primary-500 mb-2">
              Failed to Load Dashboard
            </h2>
            <p className="text-secondary-500 mb-4">
              Please check your connection and try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Retry
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const portfolio = portfolioData?.data;
  const activities = activityData?.data || [];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl lg:text-4xl font-bold text-primary-500 mb-2">
            Dashboard
          </h1>
          <p className="text-lg text-secondary-500">
            Manage your energy trading portfolio and track your activity
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <QuickActions />
        </motion.div>

        {/* Balance Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <BalanceCards
            portfolio={portfolio}
            loading={portfolioLoading}
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Bids and Auctions */}
          <div className="lg:col-span-2 space-y-8">
            {/* My Bids */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <MyBidsSection
                bids={portfolio?.activeBids || []}
                loading={portfolioLoading}
              />
            </motion.div>

            {/* My Auctions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <MyAuctionsSection
                auctions={portfolio?.wonAuctions || []}
                loading={portfolioLoading}
              />
            </motion.div>
          </div>

          {/* Right Column - Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <ActivityFeed
              activities={activities}
              loading={activityLoading}
            />
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}