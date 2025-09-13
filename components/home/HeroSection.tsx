'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { WalletConnectModal } from '@/components/wallet/WalletConnectModal';
import { 
  BoltIcon, 
  ChartBarIcon, 
  ShieldCheckIcon, 
  GlobeAmericasIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: BoltIcon,
    title: 'Instant Trading',
    description: 'Trade energy tokens instantly with transparent pricing'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Verified Supply',
    description: 'All energy sources are certified and verified on-chain'
  },
  {
    icon: ChartBarIcon,
    title: 'Real-time Analytics',
    description: 'Track market trends and optimize your trading strategy'
  },
  {
    icon: GlobeAmericasIcon,
    title: 'Global Marketplace',
    description: 'Connect with energy producers and buyers worldwide'
  }
];

export function HeroSection() {
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const handleWalletConnect = async (walletType: string) => {
    // TODO: LOCAL_AI_WIRING: Implement actual wallet connection
    console.log('Connecting to wallet:', walletType);
    setIsWalletModalOpen(false);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-neutral-100 to-white">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-primary-500">
                Decentralized
                <span className="block text-accent-500">Energy Trading</span>
              </h1>
              
              <p className="mt-6 max-w-3xl mx-auto text-xl sm:text-2xl text-secondary-500 leading-relaxed">
                Trade renewable energy tokens on Solana. Connect producers with buyers 
                through transparent auctions and instant settlements.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                onClick={() => setIsWalletModalOpen(true)}
                className="btn-accent text-lg px-8 py-4 w-full sm:w-auto"
              >
                Connect Wallet & Start Trading
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white text-lg px-8 py-4 w-full sm:w-auto"
                asChild
              >
                <a href="/auctions">
                  Browse Auctions
                </a>
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className="flex items-center justify-center w-12 h-12 bg-accent-500/10 rounded-xl group-hover:bg-accent-500/20 transition-colors duration-200">
                      <Icon className="h-6 w-6 text-accent-500" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-primary-500">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-secondary-500 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>

            {/* Stats preview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-20 bg-white rounded-2xl shadow-xl p-8 lg:p-12"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-primary-500">
                    $2.4M+
                  </div>
                  <div className="text-secondary-500 mt-1">Total Volume Traded</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-primary-500">
                    156
                  </div>
                  <div className="text-secondary-500 mt-1">Active Auctions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-primary-500">
                    1,247
                  </div>
                  <div className="text-secondary-500 mt-1">Registered Users</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <WalletConnectModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={handleWalletConnect}
      />
    </>
  );
}