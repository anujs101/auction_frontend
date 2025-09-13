// Mock data fixtures for auctions
import { Auction, Bid } from '@/types';

export const mockAuctions: Auction[] = [
  {
    id: 'auction_1',
    title: 'Solar Energy Farm - Texas',
    description: 'High-efficiency solar panels generating clean energy from our 500-acre facility in West Texas. This renewable energy comes with full REC certification and represents some of the lowest-cost solar production in the region.',
    organizerId: 'org_1',
    organizerName: 'GreenTech Solar LLC',
    energyType: 'solar',
    totalSupply: 10000,
    minimumBid: 0.045,
    currentPrice: 0.052,
    totalBids: 23,
    topBid: 0.055,
    status: 'active',
    startsAt: '2024-01-15T10:00:00Z',
    endsAt: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(), // 5 hours from now
    createdAt: '2024-01-14T15:30:00Z',
    image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    location: 'Austin, TX',
    certifications: ['REC', 'Green-e Energy', 'EPA Green Power'],
    sustainabilityScore: 95
  },
  {
    id: 'auction_2',
    title: 'Wind Power Station - California',
    description: 'Offshore wind turbines generating sustainable energy from consistent Pacific winds. Our facility features state-of-the-art turbines with minimal environmental impact.',
    organizerId: 'org_2',
    organizerName: 'Pacific Wind Co',
    energyType: 'wind',
    totalSupply: 8500,
    minimumBid: 0.038,
    currentPrice: 0.041,
    totalBids: 18,
    topBid: 0.043,
    status: 'active',
    startsAt: '2024-01-15T08:00:00Z',
    endsAt: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(), // 12 hours from now
    createdAt: '2024-01-14T12:00:00Z',
    image: 'https://images.pexels.com/photos/1556796/pexels-photo-1556796.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    location: 'San Francisco Bay, CA',
    certifications: ['REC', 'WREGIS', 'CRS'],
    sustainabilityScore: 92
  },
  {
    id: 'auction_3',
    title: 'Hydroelectric Plant - Oregon',
    description: 'Small-scale run-of-river hydro facility providing consistent, reliable renewable energy without large dam infrastructure. Fish-friendly design with low environmental impact.',
    organizerId: 'org_3',
    organizerName: 'River Power LLC',
    energyType: 'hydro',
    totalSupply: 6000,
    minimumBid: 0.035,
    currentPrice: 0.037,
    totalBids: 12,
    topBid: 0.039,
    status: 'active',
    startsAt: '2024-01-15T12:00:00Z',
    endsAt: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), // 8 hours from now
    createdAt: '2024-01-14T18:00:00Z',
    image: 'https://images.pexels.com/photos/2166/flight-landscape-nature-water.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    location: 'Portland, OR',
    certifications: ['REC', 'Low Impact Hydro', 'Green-e Energy'],
    sustainabilityScore: 88
  },
  {
    id: 'auction_4',
    title: 'Geothermal Energy - Nevada',
    description: 'Consistent baseload geothermal power from the Nevada desert. Our facility provides 24/7 renewable energy with minimal land footprint and zero emissions.',
    organizerId: 'org_4',
    organizerName: 'Desert Geothermal Inc',
    energyType: 'geothermal',
    totalSupply: 7500,
    minimumBid: 0.042,
    currentPrice: 0.045,
    totalBids: 15,
    topBid: 0.047,
    status: 'upcoming',
    startsAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
    endsAt: new Date(Date.now() + 26 * 60 * 60 * 1000).toISOString(), // 26 hours from now
    createdAt: '2024-01-15T06:00:00Z',
    image: 'https://images.pexels.com/photos/13875004/pexels-photo-13875004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    location: 'Reno, NV',
    certifications: ['REC', 'WREGIS'],
    sustainabilityScore: 90
  },
  {
    id: 'auction_5',
    title: 'Biomass Plant - Georgia',
    description: 'Sustainable biomass energy from agricultural waste and forest residues. Our plant converts organic matter into clean electricity while supporting local forestry management.',
    organizerId: 'org_5',
    organizerName: 'BioEnergy Solutions',
    energyType: 'biomass',
    totalSupply: 5200,
    minimumBid: 0.048,
    currentPrice: 0.050,
    totalBids: 8,
    topBid: 0.052,
    status: 'sealed',
    startsAt: '2024-01-14T14:00:00Z',
    endsAt: '2024-01-15T14:00:00Z',
    createdAt: '2024-01-13T10:00:00Z',
    image: 'https://images.pexels.com/photos/9800016/pexels-photo-9800016.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    location: 'Atlanta, GA',
    certifications: ['REC', 'SFI Certified', 'Green-e Energy'],
    sustainabilityScore: 85
  }
];

export const mockBids: Bid[] = [
  {
    id: 'bid_1',
    auctionId: 'auction_1',
    bidderAddress: '7xMockBidder1...ABC123',
    bidderName: 'EnergyTrader1',
    price: 0.055,
    quantity: 500,
    totalAmount: 27.50,
    timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 minutes ago
    status: 'winning',
    transactionSignature: 'mock_tx_signature_1'
  },
  {
    id: 'bid_2',
    auctionId: 'auction_1',
    bidderAddress: '8yMockBidder2...DEF456',
    bidderName: 'GreenEnergy Corp',
    price: 0.053,
    quantity: 750,
    totalAmount: 39.75,
    timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(), // 12 minutes ago
    status: 'outbid',
    transactionSignature: 'mock_tx_signature_2'
  },
  {
    id: 'bid_3',
    auctionId: 'auction_1',
    bidderAddress: '9zMockBidder3...GHI789',
    bidderName: 'Renewable Investor',
    price: 0.052,
    quantity: 300,
    totalAmount: 15.60,
    timestamp: new Date(Date.now() - 18 * 60 * 1000).toISOString(), // 18 minutes ago
    status: 'outbid',
    transactionSignature: 'mock_tx_signature_3'
  },
  {
    id: 'bid_4',
    auctionId: 'auction_2',
    bidderAddress: '5aMockBidder4...JKL012',
    bidderName: 'WindPower Ventures',
    price: 0.043,
    quantity: 1000,
    totalAmount: 43.00,
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(), // 25 minutes ago
    status: 'winning',
    transactionSignature: 'mock_tx_signature_4'
  }
];