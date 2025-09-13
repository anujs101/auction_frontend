import type { Meta, StoryObj } from '@storybook/react';
import { AuctionCard } from './AuctionCard';

const meta: Meta<typeof AuctionCard> = {
  title: 'Auction/AuctionCard',
  component: AuctionCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockAuction = {
  id: '1',
  title: 'Solar Energy Auction - California',
  description: 'High-quality solar energy from certified farms in California',
  organizerId: 'seller1',
  organizerName: 'SolarTech Inc.',
  energyType: 'solar' as const,
  totalSupply: 5000,
  minimumBid: 0.10,
  currentPrice: 0.15,
  totalBids: 15,
  topBid: 0.18,
  status: 'active' as const,
  startsAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  endsAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
  image: '/images/solar-farm.jpg',
  location: 'California, USA',
  certifications: ['REC', 'Green-e'],
  sustainabilityScore: 95,
};

export const Active: Story = {
  args: {
    auction: mockAuction,
  },
};

export const Ending: Story = {
  args: {
    auction: {
      ...mockAuction,
      endsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours left
      currentPrice: 0.18,
      totalBids: 23,
    },
  },
};

export const Wind: Story = {
  args: {
    auction: {
      ...mockAuction,
      title: 'Wind Energy Auction - Texas',
      energyType: 'wind' as const,
      location: 'Texas, USA',
      image: '/images/wind-farm.jpg',
      organizerName: 'WindPower Corp.',
    },
  },
};

export const Hydro: Story = {
  args: {
    auction: {
      ...mockAuction,
      title: 'Hydro Energy Auction - Oregon',
      energyType: 'hydro' as const,
      location: 'Oregon, USA',
      totalSupply: 8000,
      currentPrice: 0.12,
      image: '/images/hydro-dam.jpg',
      organizerName: 'HydroGen LLC',
    },
  },
};

export const HighDemand: Story = {
  args: {
    auction: {
      ...mockAuction,
      currentPrice: 0.22,
      totalBids: 45,
      endsAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 minutes left
    },
  },
};
