'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/ui/useToast';
import { 
  BoltIcon,
  CurrencyDollarIcon,
  ClockIcon,
  EyeIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

interface AuctionFormData {
  timeslotName: string;
  epoch: string;
  totalSupply: string;
  lotSize: string;
  reservePrice: string;
  priceTick: string;
}

export default function CreateAuctionPage() {
  const [formData, setFormData] = useState<AuctionFormData>({
    timeslotName: '',
    epoch: '',
    totalSupply: '',
    lotSize: '',
    reservePrice: '',
    priceTick: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: keyof AuctionFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMintTokens = async () => {
    if (!formData.totalSupply) {
      toast.error('Missing Supply Amount', 'Please enter the total supply amount before minting tokens.');
      return;
    }

    setIsMinting(true);
    try {
      // TODO: LOCAL_AI_WIRING - Connect to energy token minting contract
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Energy Tokens Minted!', 
        `Successfully minted ${formData.totalSupply} kWh energy tokens.`);
    } catch (error) {
      console.error('Failed to mint tokens:', error);
      toast.error('Minting Failed', 'Failed to mint energy tokens. Please try again.');
    } finally {
      setIsMinting(false);
    }
  };

  const handlePreview = () => {
    // TODO: LOCAL_AI_WIRING - Implement preview functionality
    toast.info('Preview Mode', 'Preview functionality will be implemented.');
  };

  const handleCreateAuction = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.timeslotName || !formData.epoch || !formData.totalSupply || 
        !formData.lotSize || !formData.reservePrice || !formData.priceTick) {
      toast.error('Missing Information', 'Please fill in all required fields.');
      return;
    }

    setIsLoading(true);
    try {
      // TODO: LOCAL_AI_WIRING - Connect form to auction creation API and blockchain transactions
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Auction Created!', 'Your energy auction has been created successfully.');
      
      // Reset form
      setFormData({
        timeslotName: '',
        epoch: '',
        totalSupply: '',
        lotSize: '',
        reservePrice: '',
        priceTick: ''
      });
    } catch (error) {
      console.error('Failed to create auction:', error);
      toast.error('Creation Failed', 'Failed to create auction. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gradient-to-br from-neutral-100 to-white"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div variants={itemVariants} className="mb-12">
          <h1 className="text-4xl font-bold text-primary-500">Create Energy Auction</h1>
          <p className="text-secondary-500 mt-2 text-lg">Set up a new timeslot for energy trading</p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleCreateAuction} className="space-y-8">
            {/* Basic Information */}
            <div>
              <h2 className="text-2xl font-semibold text-primary-500 mb-6">Auction Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-500 mb-2">
                    Timeslot Name
                  </label>
                  <input
                    type="text"
                    value={formData.timeslotName}
                    onChange={(e) => handleInputChange('timeslotName', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                    placeholder="e.g., Morning Peak Hours"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-secondary-500 mb-2">
                    Epoch
                  </label>
                  <input
                    type="number"
                    value={formData.epoch}
                    onChange={(e) => handleInputChange('epoch', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                    placeholder="1234567890"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Energy Supply */}
            <div>
              <h2 className="text-2xl font-semibold text-primary-500 mb-6">Energy Supply</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-500 mb-2">
                    <BoltIcon className="h-4 w-4 inline mr-1" />
                    Total Supply (kWh)
                  </label>
                  <input
                    type="number"
                    value={formData.totalSupply}
                    onChange={(e) => handleInputChange('totalSupply', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                    placeholder="1000"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-secondary-500 mb-2">
                    Lot Size (kWh)
                  </label>
                  <input
                    type="number"
                    value={formData.lotSize}
                    onChange={(e) => handleInputChange('lotSize', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                    placeholder="100"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div>
              <h2 className="text-2xl font-semibold text-primary-500 mb-6">Pricing</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-secondary-500 mb-2">
                    <CurrencyDollarIcon className="h-4 w-4 inline mr-1" />
                    Reserve Price ($/kWh)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.reservePrice}
                    onChange={(e) => handleInputChange('reservePrice', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                    placeholder="0.10"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-secondary-500 mb-2">
                    Price Tick ($/kWh)
                  </label>
                  <input
                    type="number"
                    step="0.001"
                    value={formData.priceTick}
                    onChange={(e) => handleInputChange('priceTick', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                    placeholder="0.001"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Energy Token Minting */}
            <div className="bg-accent-50 rounded-xl p-6 border border-accent-200">
              <div className="flex items-center gap-3 mb-4">
                <BoltIcon className="h-6 w-6 text-accent-500" />
                <h3 className="font-semibold text-primary-500 text-lg">Energy Token Minting</h3>
              </div>
              <p className="text-secondary-500 mb-6">
                You&apos;ll need to mint energy tokens representing your supply before creating the auction.
                Don&apos;t have enough tokens? Mint more first.
              </p>
              <Button
                type="button"
                onClick={handleMintTokens}
                disabled={isMinting || !formData.totalSupply}
                className="btn-accent"
              >
                {isMinting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Minting...
                  </>
                ) : (
                  <>
                    <BoltIcon className="h-5 w-5 mr-2" />
                    Mint Energy Tokens
                  </>
                )}
              </Button>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-8">
              <Button
                type="button"
                onClick={handlePreview}
                variant="outline"
                size="lg"
                className="flex-1 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white"
              >
                <EyeIcon className="h-5 w-5 mr-2" />
                Preview
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                size="lg"
                className="flex-1 btn-accent"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Create Auction
                  </>
                )}
              </Button>
            </div>

            <div className="text-center pt-4">
              <p className="text-xs text-secondary-400">
                TODO: LOCAL_AI_WIRING - Connect form to auction creation API and blockchain transactions
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}
