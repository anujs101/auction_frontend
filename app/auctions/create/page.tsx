'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreateAuctionForm } from '@/components/auction/CreateAuctionForm';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { AuctionFormData } from '@/types';
import { useToast } from '@/hooks/ui/useToast';

export default function CreateAuctionPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (formData: AuctionFormData) => {
    setIsSubmitting(true);
    
    try {
      // TODO: LOCAL_AI_WIRING: Implement real auction creation flow
      // Step 1: Mint energy tokens
      // Step 2: Create auction with supply commitment
      // Step 3: Escrow energy tokens
      
      // Mock implementation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const response = await fetch('/api/auctions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to create auction');
      }

      const result = await response.json();
      
      toast.success('Auction Created Successfully!', 
        'Your auction has been created and will be live shortly.');
      
      // Redirect to the new auction
      window.location.href = `/auctions/${result.data.id}`;
      
    } catch (error) {
      console.error('Failed to create auction:', error);
      toast.error('Failed to Create Auction', 
        'Please check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button variant="outline" asChild className="mb-6">
            <Link href="/auctions" className="inline-flex items-center space-x-2">
              <ArrowLeftIcon className="h-4 w-4" />
              <span>Back to Auctions</span>
            </Link>
          </Button>

          <h1 className="text-3xl lg:text-4xl font-bold text-primary-500 mb-2">
            Create Energy Auction
          </h1>
          <p className="text-lg text-secondary-500">
            List your renewable energy for auction and connect with buyers
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:p-8"
        >
          <CreateAuctionForm
            onSubmit={handleSubmit}
            loading={isSubmitting}
          />
        </motion.div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            Need Help Creating Your Auction?
          </h3>
          <div className="text-blue-800 space-y-2">
            <p>• Ensure your energy certificates are valid and up-to-date</p>
            <p>• Set competitive pricing based on current market rates</p>
            <p>• Provide detailed descriptions to attract more bidders</p>
            <p>• Consider the optimal auction duration for your energy type</p>
          </div>
          <div className="mt-4">
            <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
              View Documentation
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}