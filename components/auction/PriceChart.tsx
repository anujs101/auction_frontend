'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import { ChartBarIcon } from '@heroicons/react/24/outline';

interface PriceChartProps {
  auctionId: string;
  timeRange?: '1h' | '24h' | '7d';
  data?: any[];
}

// TODO: LOCAL_AI_WIRING: Connect to real price data API
// Currently shows mock data for demonstration
const generateMockData = (timeRange: string) => {
  const now = new Date();
  const points = timeRange === '1h' ? 12 : timeRange === '24h' ? 24 : 7;
  const interval = timeRange === '1h' ? 5 * 60 * 1000 : timeRange === '24h' ? 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  
  const data = [];
  let basePrice = 0.045;
  
  for (let i = 0; i < points; i++) {
    const timestamp = new Date(now.getTime() - (points - i - 1) * interval);
    const variation = (Math.random() - 0.5) * 0.01;
    basePrice = Math.max(0.03, Math.min(0.08, basePrice + variation));
    
    data.push({
      timestamp: timestamp.toISOString(),
      price: basePrice,
      volume: Math.floor(Math.random() * 1000) + 500,
      time: timeRange === '7d' 
        ? timestamp.toLocaleDateString() 
        : timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  }
  
  return data;
};

export function PriceChart({ auctionId, timeRange = '24h', data }: PriceChartProps) {
  const [selectedRange, setSelectedRange] = useState(timeRange);
  const [chartType, setChartType] = useState<'line' | 'area'>('area');
  
  // TODO: LOCAL_AI_WIRING: Replace with real API call
  const chartData = data || generateMockData(selectedRange);
  
  const timeRangeOptions = [
    { value: '1h', label: '1H' },
    { value: '24h', label: '24H' },
    { value: '7d', label: '7D' }
  ];

  const formatPrice = (value: number) => `$${value.toFixed(3)}`;
  const formatVolume = (value: number) => `${value} kWh`;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <ChartBarIcon className="h-5 w-5 text-primary-500" />
          <h3 className="text-lg font-semibold text-primary-500">Price History</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Time Range Selector */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            {timeRangeOptions.map((option) => (
              <Button
                key={option.value}
                variant={selectedRange === option.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedRange(option.value as any)}
                className={`px-3 py-1 text-xs ${
                  selectedRange === option.value 
                    ? 'bg-white shadow-sm' 
                    : 'hover:bg-gray-200'
                }`}
              >
                {option.label}
              </Button>
            ))}
          </div>
          
          {/* Chart Type Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setChartType(chartType === 'line' ? 'area' : 'line')}
            className="px-3 py-1 text-xs"
          >
            {chartType === 'line' ? 'Area' : 'Line'}
          </Button>
        </div>
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="h-64 w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A27B5C" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#A27B5C" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="time" 
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                tickFormatter={formatPrice}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value: number, name: string) => [
                  name === 'price' ? formatPrice(value) : formatVolume(value),
                  name === 'price' ? 'Price/kWh' : 'Volume'
                ]}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#A27B5C"
                strokeWidth={2}
                fill="url(#priceGradient)"
              />
            </AreaChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="time" 
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                tickFormatter={formatPrice}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value: number, name: string) => [
                  name === 'price' ? formatPrice(value) : formatVolume(value),
                  name === 'price' ? 'Price/kWh' : 'Volume'
                ]}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#A27B5C"
                strokeWidth={2}
                dot={{ fill: '#A27B5C', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#A27B5C', strokeWidth: 2 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </motion.div>

      {/* Chart Summary */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-secondary-500">Current:</span>
            <span className="ml-2 font-bold text-primary-500">
              {formatPrice(chartData[chartData.length - 1]?.price || 0)}
            </span>
          </div>
          <div>
            <span className="text-secondary-500">High:</span>
            <span className="ml-2 font-bold text-green-600">
              {formatPrice(Math.max(...chartData.map(d => d.price)))}
            </span>
          </div>
          <div>
            <span className="text-secondary-500">Low:</span>
            <span className="ml-2 font-bold text-red-600">
              {formatPrice(Math.min(...chartData.map(d => d.price)))}
            </span>
          </div>
          <div>
            <span className="text-secondary-500">Avg Volume:</span>
            <span className="ml-2 font-medium text-accent-500">
              {formatVolume(Math.round(chartData.reduce((sum, d) => sum + d.volume, 0) / chartData.length))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}