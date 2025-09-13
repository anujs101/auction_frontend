'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { AuctionGrid } from '@/components/auction/AuctionGrid';
import { FilterSidebar } from '@/components/auction/FilterSidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { AuctionFilters } from '@/types';
import Link from 'next/link';

// TODO: LOCAL_AI_WIRING: Replace with real API call
const fetchAuctions = async (filters: AuctionFilters & { page?: number; limit?: number }) => {
  const params = new URLSearchParams();
  
  if (filters.page) params.append('page', filters.page.toString());
  if (filters.limit) params.append('limit', filters.limit.toString());
  if (filters.status?.length) params.append('status', filters.status.join(','));
  if (filters.energyType?.length) params.append('energyType', filters.energyType.join(','));
  if (filters.sortBy) params.append('sortBy', filters.sortBy);
  if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
  if (filters.search) params.append('search', filters.search);
  
  const response = await fetch(`/api/auctions?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch auctions');
  }
  
  return response.json();
};

export default function AuctionsPage() {
  const [filters, setFilters] = useState<AuctionFilters>({
    status: ['active', 'upcoming'],
    sortBy: 'endTime',
    sortOrder: 'asc'
  });
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useQuery({
    queryKey: ['auctions', filters, search, page],
    queryFn: () => fetchAuctions({ ...filters, search, page, limit: 12 }),
    staleTime: 30000,
  });

  const handleFiltersChange = (newFilters: AuctionFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when filters change
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 lg:mb-0"
          >
            <h1 className="text-3xl lg:text-4xl font-bold text-primary-500 mb-2">
              Energy Auctions
            </h1>
            <p className="text-lg text-secondary-500">
              Discover and bid on renewable energy from verified producers
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Button asChild className="btn-accent">
              <Link href="/auctions/create" className="inline-flex items-center space-x-2">
                <PlusIcon className="h-5 w-5" />
                <span>Create Auction</span>
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search auctions..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </form>
            
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center space-x-2"
            >
              <AdjustmentsHorizontalIcon className="h-5 w-5" />
              <span>Filters</span>
            </Button>
          </div>

          {/* Results count */}
          {data && (
            <p className="text-sm text-secondary-500">
              Showing {data.data.length} of {data.pagination.total} auctions
            </p>
          )}
        </motion.div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-80"
            >
              <FilterSidebar
                filters={filters}
                onFiltersChange={handleFiltersChange}
              />
            </motion.div>
          )}

          {/* Auction Grid */}
          <div className="flex-1">
            {error ? (
              <div className="text-center py-12">
                <p className="text-red-600 mb-4">Failed to load auctions</p>
                <Button onClick={() => window.location.reload()}>
                  Try Again
                </Button>
              </div>
            ) : (
              <AuctionGrid
                auctions={data?.data || []}
                loading={isLoading}
                onAuctionClick={(id) => window.location.href = `/auctions/${id}`}
              />
            )}

            {/* Pagination */}
            {data?.pagination && data.pagination.total > 12 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 flex justify-center"
              >
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </Button>
                  <span className="px-4 py-2 text-sm text-secondary-500">
                    Page {page} of {Math.ceil(data.pagination.total / 12)}
                  </span>
                  <Button
                    variant="outline"
                    disabled={!data.pagination.hasNext}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}