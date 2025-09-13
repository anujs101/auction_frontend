'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { 
  TrophyIcon,
  BoltIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import { formatTimeAgo } from '@/lib/utils';

interface Activity {
  id: string;
  type: 'bid_placed' | 'auction_won' | 'token_received' | 'withdrawal' | 'auction_created';
  description: string;
  amount?: number;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
  metadata?: Record<string, any>;
}

interface ActivityFeedProps {
  activities: Activity[];
  loading?: boolean;
}

const activityIcons = {
  bid_placed: TrophyIcon,
  auction_won: CheckCircleIcon,
  token_received: BoltIcon,
  withdrawal: CurrencyDollarIcon,
  auction_created: BoltIcon
};

const activityColors = {
  bid_placed: 'text-blue-600 bg-blue-50',
  auction_won: 'text-green-600 bg-green-50',
  token_received: 'text-accent-500 bg-accent-50',
  withdrawal: 'text-purple-600 bg-purple-50',
  auction_created: 'text-orange-600 bg-orange-50'
};

const statusColors = {
  completed: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  failed: 'bg-red-100 text-red-800'
};

export function ActivityFeed({ activities, loading }: ActivityFeedProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-primary-500 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-semibold text-primary-500 mb-4">
        Recent Activity
      </h3>

      {activities.length === 0 ? (
        <div className="text-center py-8">
          <ClockIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-secondary-500">No recent activity</p>
          <p className="text-sm text-gray-400">
            Your trading activity will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {activities.map((activity, index) => {
            const Icon = activityIcons[activity.type];
            const colorClasses = activityColors[activity.type];
            
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className={`p-2 rounded-lg ${colorClasses}`}>
                  <Icon className="h-5 w-5" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-primary-500 truncate">
                      {activity.description}
                    </p>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ml-2 ${statusColors[activity.status]}`}
                    >
                      {activity.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-secondary-500">
                    <span>{formatTimeAgo(activity.timestamp)}</span>
                    {activity.amount && (
                      <span className="font-medium">
                        ${activity.amount.toFixed(2)}
                      </span>
                    )}
                  </div>
                  
                  {/* Additional metadata */}
                  {activity.metadata && (
                    <div className="mt-2 text-xs text-gray-400">
                      {activity.type === 'bid_placed' && activity.metadata.auctionId && (
                        <span>Auction #{activity.metadata.auctionId.slice(-6)}</span>
                      )}
                      {activity.type === 'token_received' && activity.metadata.quantity && (
                        <span>{activity.metadata.quantity.toLocaleString()} kWh received</span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}