import type { Meta, StoryObj } from '@storybook/react';
import { PriceChart } from './PriceChart';

const meta: Meta<typeof PriceChart> = {
  title: 'Auction/PriceChart',
  component: PriceChart,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockPriceHistory = [
  { timestamp: '2024-01-01T00:00:00Z', price: 0.12, volume: 100 },
  { timestamp: '2024-01-01T01:00:00Z', price: 0.13, volume: 150 },
  { timestamp: '2024-01-01T02:00:00Z', price: 0.14, volume: 200 },
  { timestamp: '2024-01-01T03:00:00Z', price: 0.15, volume: 180 },
  { timestamp: '2024-01-01T04:00:00Z', price: 0.16, volume: 220 },
  { timestamp: '2024-01-01T05:00:00Z', price: 0.17, volume: 250 },
  { timestamp: '2024-01-01T06:00:00Z', price: 0.18, volume: 300 },
];

export const Default: Story = {
  args: {
    auctionId: '1',
    data: mockPriceHistory,
  },
};

export const VolatileMarket: Story = {
  args: {
    auctionId: '1',
    data: [
      { timestamp: '2024-01-01T00:00:00Z', price: 0.12, volume: 100 },
      { timestamp: '2024-01-01T01:00:00Z', price: 0.18, volume: 150 },
      { timestamp: '2024-01-01T02:00:00Z', price: 0.14, volume: 200 },
      { timestamp: '2024-01-01T03:00:00Z', price: 0.20, volume: 180 },
      { timestamp: '2024-01-01T04:00:00Z', price: 0.16, volume: 220 },
      { timestamp: '2024-01-01T05:00:00Z', price: 0.22, volume: 250 },
      { timestamp: '2024-01-01T06:00:00Z', price: 0.19, volume: 300 },
    ],
  },
};

export const SteadyGrowth: Story = {
  args: {
    auctionId: '1',
    data: [
      { timestamp: '2024-01-01T00:00:00Z', price: 0.12, volume: 100 },
      { timestamp: '2024-01-01T01:00:00Z', price: 0.125, volume: 110 },
      { timestamp: '2024-01-01T02:00:00Z', price: 0.13, volume: 120 },
      { timestamp: '2024-01-01T03:00:00Z', price: 0.135, volume: 130 },
      { timestamp: '2024-01-01T04:00:00Z', price: 0.14, volume: 140 },
      { timestamp: '2024-01-01T05:00:00Z', price: 0.145, volume: 150 },
      { timestamp: '2024-01-01T06:00:00Z', price: 0.15, volume: 160 },
    ],
  },
};
