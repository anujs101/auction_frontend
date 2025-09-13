'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  PlusIcon,
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const actions = [
  {
    title: 'Create Auction',
    description: 'List your energy for auction',
    icon: PlusIcon,
    href: '/auctions/create',
    color: 'bg-accent-500 hover:bg-accent-600',
    textColor: 'text-white'
  },
  {
    title: 'Browse Auctions',
    description: 'Find energy to bid on',
    icon: MagnifyingGlassIcon,
    href: '/auctions',
    color: 'bg-blue-500 hover:bg-blue-600',
    textColor: 'text-white'
  },
  {
    title: 'Withdraw Funds',
    description: 'Transfer USDC to wallet',
    icon: ArrowDownTrayIcon,
    href: '#',
    color: 'bg-green-500 hover:bg-green-600',
    textColor: 'text-white',
    onClick: () => {
      // TODO: LOCAL_AI_WIRING: Implement withdrawal flow
      console.log('Withdraw funds clicked');
    }
  },
  {
    title: 'View Analytics',
    description: 'Track your performance',
    icon: ChartBarIcon,
    href: '/analytics',
    color: 'bg-purple-500 hover:bg-purple-600',
    textColor: 'text-white'
  }
];

export function QuickActions() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-primary-500 mb-4">
        Quick Actions
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          
          return (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {action.href !== '#' ? (
                <Button
                  asChild
                  className={`w-full h-auto p-4 flex-col space-y-2 ${action.color} ${action.textColor}`}
                >
                  <Link href={action.href}>
                    <Icon className="h-6 w-6" />
                    <div className="text-center">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-xs opacity-90">{action.description}</div>
                    </div>
                  </Link>
                </Button>
              ) : (
                <Button
                  onClick={action.onClick}
                  className={`w-full h-auto p-4 flex-col space-y-2 ${action.color} ${action.textColor}`}
                >
                  <Icon className="h-6 w-6" />
                  <div className="text-center">
                    <div className="font-medium">{action.title}</div>
                    <div className="text-xs opacity-90">{action.description}</div>
                  </div>
                </Button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}