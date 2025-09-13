'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { AuctionFilters } from '@/types';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface FilterSidebarProps {
  filters: AuctionFilters;
  onFiltersChange: (filters: AuctionFilters) => void;
}

const statusOptions = [
  { value: 'upcoming' as const, label: 'Upcoming' },
  { value: 'active' as const, label: 'Active' },
  { value: 'sealed' as const, label: 'Sealed' },
  { value: 'ended' as const, label: 'Ended' },
  { value: 'settled' as const, label: 'Settled' },
];

const energyTypeOptions = [
  { value: 'solar' as const, label: 'Solar' },
  { value: 'wind' as const, label: 'Wind' },
  { value: 'hydro' as const, label: 'Hydro' },
  { value: 'geothermal' as const, label: 'Geothermal' },
  { value: 'biomass' as const, label: 'Biomass' },
];

const sortOptions = [
  { value: 'endTime', label: 'End Time' },
  { value: 'price', label: 'Price' },
  { value: 'supply', label: 'Supply' },
  { value: 'created', label: 'Created' },
];

export function FilterSidebar({ filters, onFiltersChange }: FilterSidebarProps) {
  const [localFilters, setLocalFilters] = useState<AuctionFilters>(filters);

  const handleStatusChange = (status: 'upcoming' | 'active' | 'sealed' | 'ended' | 'settled', checked: boolean) => {
    const newStatus = checked
      ? [...(localFilters.status || []), status]
      : (localFilters.status || []).filter(s => s !== status);
    
    const newFilters = { ...localFilters, status: newStatus };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleEnergyTypeChange = (energyType: 'solar' | 'wind' | 'hydro' | 'geothermal' | 'biomass', checked: boolean) => {
    const newEnergyTypes = checked
      ? [...(localFilters.energyType || []), energyType]
      : (localFilters.energyType || []).filter(t => t !== energyType);
    
    const newFilters = { ...localFilters, energyType: newEnergyTypes };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handlePriceRangeChange = (values: number[]) => {
    const newFilters = {
      ...localFilters,
      priceRange: { min: values[0], max: values[1] }
    };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSupplyRangeChange = (values: number[]) => {
    const newFilters = {
      ...localFilters,
      supplyRange: { min: values[0], max: values[1] }
    };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSortChange = (sortBy: string) => {
    const newFilters = { ...localFilters, sortBy: sortBy as any };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSortOrderChange = (sortOrder: string) => {
    const newFilters = { ...localFilters, sortOrder: sortOrder as 'asc' | 'desc' };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleLocationChange = (location: string) => {
    const newFilters = { ...localFilters, location };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters: AuctionFilters = {
      status: ['active', 'upcoming'],
      sortBy: 'endTime',
      sortOrder: 'asc'
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-primary-500">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-secondary-500 hover:text-primary-500"
        >
          <XMarkIcon className="h-4 w-4 mr-1" />
          Clear
        </Button>
      </div>

      <div className="space-y-6">
        {/* Status Filter */}
        <div>
          <Label className="text-base font-medium text-primary-500 mb-3 block">
            Status
          </Label>
          <div className="space-y-2">
            {statusOptions.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`status-${option.value}`}
                  checked={(localFilters.status || []).includes(option.value)}
                  onCheckedChange={(checked) => 
                    handleStatusChange(option.value, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`status-${option.value}`}
                  className="text-sm text-secondary-500 cursor-pointer"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Energy Type Filter */}
        <div>
          <Label className="text-base font-medium text-primary-500 mb-3 block">
            Energy Type
          </Label>
          <div className="space-y-2">
            {energyTypeOptions.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`energy-${option.value}`}
                  checked={(localFilters.energyType || []).includes(option.value)}
                  onCheckedChange={(checked) => 
                    handleEnergyTypeChange(option.value, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`energy-${option.value}`}
                  className="text-sm text-secondary-500 cursor-pointer"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <Label className="text-base font-medium text-primary-500 mb-3 block">
            Price Range ($/kWh)
          </Label>
          <div className="px-2">
            <Slider
              value={[
                localFilters.priceRange?.min || 0,
                localFilters.priceRange?.max || 0.1
              ]}
              onValueChange={handlePriceRangeChange}
              max={0.1}
              min={0}
              step={0.001}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-secondary-500">
              <span>${(localFilters.priceRange?.min || 0).toFixed(3)}</span>
              <span>${(localFilters.priceRange?.max || 0.1).toFixed(3)}</span>
            </div>
          </div>
        </div>

        {/* Supply Range */}
        <div>
          <Label className="text-base font-medium text-primary-500 mb-3 block">
            Supply Range (kWh)
          </Label>
          <div className="px-2">
            <Slider
              value={[
                localFilters.supplyRange?.min || 0,
                localFilters.supplyRange?.max || 20000
              ]}
              onValueChange={handleSupplyRangeChange}
              max={20000}
              min={0}
              step={100}
              className="mb-2"
            />
            <div className="flex justify-between text-xs text-secondary-500">
              <span>{(localFilters.supplyRange?.min || 0).toLocaleString()}</span>
              <span>{(localFilters.supplyRange?.max || 20000).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Location */}
        <div>
          <Label htmlFor="location" className="text-base font-medium text-primary-500 mb-3 block">
            Location
          </Label>
          <Input
            id="location"
            placeholder="Enter location..."
            value={localFilters.location || ''}
            onChange={(e) => handleLocationChange(e.target.value)}
          />
        </div>

        {/* Sort By */}
        <div>
          <Label className="text-base font-medium text-primary-500 mb-3 block">
            Sort By
          </Label>
          <Select
            value={localFilters.sortBy || 'endTime'}
            onValueChange={handleSortChange}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort Order */}
        <div>
          <Label className="text-base font-medium text-primary-500 mb-3 block">
            Sort Order
          </Label>
          <Select
            value={localFilters.sortOrder || 'asc'}
            onValueChange={handleSortOrderChange}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asc">Ascending</SelectItem>
              <SelectItem value="desc">Descending</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </motion.div>
  );
}