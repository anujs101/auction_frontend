'use client';

import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { 
  BoltIcon, 
  CurrencyDollarIcon, 
  UserGroupIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';

// TODO: LOCAL_AI_WIRING: Replace with real API endpoint
const fetchPlatformStats = async () => {
  // Mock API call - replace with real endpoint
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    totalVolumeTraded: 2456789,
    activeAuctions: 156,
    totalUsers: 1247,
    avgAuctionTime: 24,
    totalEnergyTraded: 45678,
    topEnergyType: 'solar'
  };
};

const statItems = [
  {
    icon: CurrencyDollarIcon,
    label: 'Total Volume',
    key: 'totalVolumeTraded' as const,
    format: (value: number) => `$${(value / 1000000).toFixed(1)}M`,
    color: 'text-green-600'
  },
  {
    icon: BoltIcon,
    label: 'Active Auctions',
    key: 'activeAuctions' as const,
    format: (value: number) => value.toLocaleString(),
    color: 'text-accent-500'
  },
  {
    icon: UserGroupIcon,
    label: 'Registered Users',
    key: 'totalUsers' as const,
    format: (value: number) => value.toLocaleString(),
    color: 'text-blue-600'
  },
  {
    icon: ClockIcon,
    label: 'Avg. Auction Time',
    key: 'avgAuctionTime' as const,
    format: (value: number) => `${value}h`,
    color: 'text-purple-600'
  }
];

export function StatsOverview() {
  const { data: stats, isLoading, error } = useQuery({
    queryKey: ['platform-stats'],
    queryFn: fetchPlatformStats,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (error) {
    return (
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red-600">Failed to load platform statistics</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-bold text-primary-500"
          >
            Platform Statistics
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-xl text-secondary-500"
          >
            Real-time insights into our growing energy marketplace
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {statItems.map((stat, index) => {
            const Icon = stat.icon;
            const value = stats ? stats[stat.key] : 0;
            
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`text-2xl lg:text-3xl font-bold ${stat.color} transition-colors duration-300`}>
                      {isLoading ? (
                        <div className="h-8 w-20 bg-gray-200 rounded animate-pulse"></div>
                      ) : (
                        stat.format(value)
                      )}
                    </div>
                    <div className="text-secondary-500 mt-1 font-medium">
                      {stat.label}
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg bg-gray-100`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                
                {!isLoading && (
                  <div className="mt-4 flex items-center text-sm text-gray-600">
                    <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                    Live data
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Additional insights */}
        {stats && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-xl p-8 text-white text-center"
          >
            <h3 className="text-xl font-bold mb-2">
              {stats.totalEnergyTraded.toLocaleString()} kWh of clean energy traded
            </h3>
            <p className="text-accent-100">
              Most popular energy type: <span className="font-semibold capitalize">{stats.topEnergyType}</span>
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}