'use client';

import { motion } from 'framer-motion';
import { 
  CurrencyDollarIcon,
  BoltIcon,
  TrophyIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { Portfolio } from '@/types';

interface BalanceCardsProps {
  portfolio?: Portfolio;
  loading?: boolean;
}

export function BalanceCards({ portfolio, loading }: BalanceCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow-sm animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
              <div className="w-16 h-4 bg-gray-200 rounded"></div>
            </div>
            <div className="w-20 h-8 bg-gray-200 rounded mb-2"></div>
            <div className="w-24 h-4 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: 'USDC Balance',
      value: `$${(portfolio?.usdcBalance || 0).toFixed(2)}`,
      change: '+2.5%',
      changeType: 'positive' as const,
      icon: CurrencyDollarIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Energy Tokens',
      value: `${(portfolio?.totalEnergyOwned || 0).toLocaleString()} kWh`,
      change: '+12.3%',
      changeType: 'positive' as const,
      icon: BoltIcon,
      color: 'text-accent-500',
      bgColor: 'bg-accent-50'
    },
    {
      title: 'Active Bids',
      value: (portfolio?.activeBids?.length || 0).toString(),
      change: '3 winning',
      changeType: 'positive' as const,
      icon: TrophyIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Total Spent',
      value: `$${(portfolio?.totalSpent || 0).toFixed(2)}`,
      change: '+8.1%',
      changeType: 'positive' as const,
      icon: ChartBarIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${card.bgColor}`}>
                <Icon className={`h-6 w-6 ${card.color}`} />
              </div>
              <div className={`text-sm font-medium ${
                card.changeType === 'positive' ? 'text-green-600' :
                card.changeType === 'negative' ? 'text-red-600' :
                'text-gray-600'
              }`}>
                {card.change}
              </div>
            </div>
            
            <div className={`text-2xl font-bold ${card.color} mb-1`}>
              {card.value}
            </div>
            
            <div className="text-sm text-secondary-500">
              {card.title}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}