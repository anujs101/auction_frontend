import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

interface AdminStatsProps {
  activeAuctions: number;
  sealableAuctions: number;
  settleableAuctions: number;
  completedAuctions: number;
  loading?: boolean;
}

export function AdminStats({
  activeAuctions,
  sealableAuctions,
  settleableAuctions,
  completedAuctions,
  loading = false
}: AdminStatsProps) {
  const stats = [
    {
      title: 'Active Auctions',
      value: activeAuctions,
      icon: BoltIcon,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      description: 'Currently running'
    },
    {
      title: 'Ready to Seal',
      value: sealableAuctions,
      icon: ExclamationTriangleIcon,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      description: 'Ended auctions'
    },
    {
      title: 'Ready to Settle',
      value: settleableAuctions,
      icon: ClockIcon,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      description: 'Sealed auctions'
    },
    {
      title: 'Completed',
      value: completedAuctions,
      icon: CheckCircleIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Settled auctions'
    }
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 bg-gray-200 rounded"></div>
                  <div className="w-12 h-8 bg-gray-200 rounded"></div>
                </div>
                <div className="w-24 h-4 bg-gray-200 rounded mb-2"></div>
                <div className="w-16 h-3 bg-gray-200 rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-500">
                    {stat.value}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {stat.title}
                </h3>
                <p className="text-sm text-secondary-500">
                  {stat.description}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
