'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  CurrencyDollarIcon, 
  BoltIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { Auction, BidFormData } from '@/types';
import { cn } from '@/lib/utils';

interface BidModalProps {
  auction: Auction;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (bidData: BidFormData) => Promise<void>;
  userBalance: number;
}

type Step = 'form' | 'confirm' | 'signing' | 'success' | 'error';

export function BidModal({ auction, isOpen, onClose, onSubmit, userBalance }: BidModalProps) {
  const [step, setStep] = useState<Step>('form');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Form state
  const [price, setPrice] = useState(auction.currentPrice + 0.001);
  const [quantity, setQuantity] = useState(100);
  const [maxPrice, setMaxPrice] = useState<number | undefined>();

  const totalCost = price * quantity;
  const minimumBid = Math.max(auction.minimumBid, auction.currentPrice + 0.001);
  const canAfford = totalCost <= userBalance;
  const isValidBid = price >= minimumBid && quantity > 0 && quantity <= auction.totalSupply;

  const handleClose = () => {
    if (loading) return;
    setStep('form');
    setError(null);
    onClose();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidBid || !canAfford) return;
    setStep('confirm');
  };

  const handleConfirmBid = async () => {
    setLoading(true);
    setStep('signing');
    
    try {
      // TODO: LOCAL_AI_WIRING: Implement actual transaction flow
      // Step 1: Call POST /api/transactions/prepare with bid data
      // Step 2: Prompt wallet to sign the prepared transaction  
      // Step 3: Submit signed transaction via POST /api/transactions/submit
      // Step 4: Monitor transaction status via WebSocket
      
      // Simulate transaction process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const bidData: BidFormData = {
        auctionId: auction.id,
        price,
        quantity,
        maxPrice
      };
      
      await onSubmit(bidData);
      setStep('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place bid');
      setStep('error');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 'form':
        return (
          <form onSubmit={handleFormSubmit} className="space-y-6">
            {/* Auction info */}
            <div className="bg-neutral-100 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-primary-500">{auction.title}</h4>
                <Badge variant="secondary" className="text-xs">
                  {auction.energyType}
                </Badge>
              </div>
              <div className="text-sm text-secondary-500">
                Current Price: <span className="font-medium">${auction.currentPrice.toFixed(3)}/kWh</span>
              </div>
              <div className="text-sm text-secondary-500">
                Available: <span className="font-medium">{auction.totalSupply.toLocaleString()} kWh</span>
              </div>
            </div>

            {/* Price input */}
            <div>
              <Label htmlFor="bid-price" className="text-base font-medium">
                Bid Price (per kWh)
              </Label>
              <div className="mt-2 relative">
                <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="bid-price"
                  type="number"
                  step="0.001"
                  min={minimumBid}
                  value={price}
                  onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                  className="pl-10"
                  placeholder="0.000"
                />
              </div>
              <div className="mt-1 text-sm text-secondary-500">
                Minimum bid: ${minimumBid.toFixed(3)}/kWh
              </div>
            </div>

            {/* Quantity input */}
            <div>
              <Label htmlFor="bid-quantity" className="text-base font-medium">
                Quantity (kWh)
              </Label>
              <div className="mt-2 relative">
                <BoltIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="bid-quantity"
                  type="number"
                  min="1"
                  max={auction.totalSupply}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                  className="pl-10"
                  placeholder="100"
                />
              </div>
            </div>

            {/* Max price (optional) */}
            <div>
              <Label htmlFor="max-price" className="text-base font-medium flex items-center space-x-1">
                <span>Maximum Price (optional)</span>
                <InformationCircleIcon className="h-4 w-4 text-gray-400" />
              </Label>
              <div className="mt-2 relative">
                <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="max-price"
                  type="number"
                  step="0.001"
                  min={price}
                  value={maxPrice || ''}
                  onChange={(e) => setMaxPrice(parseFloat(e.target.value) || undefined)}
                  className="pl-10"
                  placeholder="Auto-bid up to this price"
                />
              </div>
              <div className="mt-1 text-sm text-secondary-500">
                Set a maximum price for automatic bidding
              </div>
            </div>

            {/* Cost summary */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center text-lg font-medium">
                <span>Total Cost:</span>
                <span className={cn(
                  "font-bold",
                  canAfford ? "text-primary-500" : "text-red-500"
                )}>
                  ${totalCost.toFixed(2)} USDC
                </span>
              </div>
              <div className="mt-2 text-sm text-secondary-500 flex justify-between">
                <span>Your Balance:</span>
                <span>${userBalance.toFixed(2)} USDC</span>
              </div>
            </div>

            {/* Validation messages */}
            {!canAfford && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center space-x-2">
                <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
                <span className="text-red-800 text-sm">
                  Insufficient balance. You need ${(totalCost - userBalance).toFixed(2)} more USDC.
                </span>
              </div>
            )}

            {price < minimumBid && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-center space-x-2">
                <InformationCircleIcon className="h-5 w-5 text-yellow-500" />
                <span className="text-yellow-800 text-sm">
                  Bid must be at least ${minimumBid.toFixed(3)}/kWh
                </span>
              </div>
            )}

            {/* Submit button */}
            <Button
              type="submit"
              disabled={!isValidBid || !canAfford}
              className="w-full btn-accent"
              size="lg"
            >
              Review Bid
            </Button>
          </form>
        );

      case 'confirm':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium text-primary-500 mb-2">
                Confirm Your Bid
              </h3>
              <p className="text-secondary-500">
                Please review your bid details before signing
              </p>
            </div>

            {/* Bid summary */}
            <div className="bg-neutral-100 rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-secondary-500">Auction:</span>
                <span className="font-medium">{auction.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-500">Bid Price:</span>
                <span className="font-medium">${price.toFixed(3)}/kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-500">Quantity:</span>
                <span className="font-medium">{quantity.toLocaleString()} kWh</span>
              </div>
              {maxPrice && (
                <div className="flex justify-between">
                  <span className="text-secondary-500">Max Price:</span>
                  <span className="font-medium">${maxPrice.toFixed(3)}/kWh</span>
                </div>
              )}
              <hr className="border-gray-300" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Cost:</span>
                <span>${totalCost.toFixed(2)} USDC</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setStep('form')}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleConfirmBid}
                disabled={loading}
                className="flex-1 btn-accent"
              >
                Sign & Submit Bid
              </Button>
            </div>
          </div>
        );

      case 'signing':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="h-16 w-16 border-4 border-accent-500 border-t-transparent rounded-full"
              />
            </div>
            <div>
              <h3 className="text-lg font-medium text-primary-500 mb-2">
                Please Sign Transaction
              </h3>
              <p className="text-secondary-500">
                Check your wallet to sign the bid transaction
              </p>
            </div>
          </div>
        );

      case 'success':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <CheckCircleIcon className="h-16 w-16 text-green-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-primary-500 mb-2">
                Bid Submitted Successfully!
              </h3>
              <p className="text-secondary-500">
                Your bid of ${price.toFixed(3)}/kWh for {quantity.toLocaleString()} kWh has been placed.
              </p>
            </div>
            <Button
              onClick={handleClose}
              className="w-full btn-primary"
            >
              Done
            </Button>
          </div>
        );

      case 'error':
        return (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <ExclamationTriangleIcon className="h-16 w-16 text-red-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-red-600 mb-2">
                Bid Failed
              </h3>
              <p className="text-secondary-500">
                {error || 'Something went wrong. Please try again.'}
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={() => setStep('form')}
                className="flex-1"
              >
                Try Again
              </Button>
              <Button
                onClick={handleClose}
                className="flex-1 btn-primary"
              >
                Close
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {step === 'form' ? 'Place Bid' : 
             step === 'confirm' ? 'Confirm Bid' :
             step === 'signing' ? 'Signing Transaction' :
             step === 'success' ? 'Bid Successful' : 'Bid Failed'}
          </DialogTitle>
        </DialogHeader>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}