'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  WalletIcon,
  ShieldCheckIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (walletType: string) => Promise<void>;
}

const walletOptions = [
  {
    id: 'phantom',
    name: 'Phantom',
    description: 'The most popular Solana wallet',
    icon: '👻',
    url: 'https://phantom.app/',
    status: 'recommended'
  },
  {
    id: 'solflare',
    name: 'Solflare',
    description: 'Secure multi-chain wallet',
    icon: '☀️',
    url: 'https://solflare.com/',
    status: 'popular'
  },
  {
    id: 'backpack',
    name: 'Backpack',
    description: 'The wallet built for DeFi',
    icon: '🎒',
    url: 'https://backpack.app/',
    status: 'new'
  },
  {
    id: 'torus',
    name: 'Torus',
    description: 'Social login wallet',
    icon: '🌐',
    url: 'https://tor.us/',
    status: 'social'
  }
];

export function WalletConnectModal({ isOpen, onClose, onConnect }: WalletConnectModalProps) {
  const [connecting, setConnecting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async (walletId: string) => {
    setConnecting(walletId);
    setError(null);

    try {
      // TODO: LOCAL_AI_WIRING: Implement actual wallet detection and connection
      // Check if wallet is installed
      // If not installed, show install prompt
      // If installed, attempt connection
      
      // Simulate connection process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For now, just call the mock connect function
      await onConnect(walletId);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet');
    } finally {
      setConnecting(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      recommended: { color: 'bg-green-100 text-green-800', text: 'Recommended' },
      popular: { color: 'bg-blue-100 text-blue-800', text: 'Popular' },
      new: { color: 'bg-purple-100 text-purple-800', text: 'New' },
      social: { color: 'bg-orange-100 text-orange-800', text: 'Social Login' }
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    if (!config) return null;

    return (
      <Badge variant="secondary" className={config.color}>
        {config.text}
      </Badge>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <WalletIcon className="h-5 w-5" />
            <span>Connect Your Wallet</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Info banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <InformationCircleIcon className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Secure Connection</p>
                <p>
                  Don&apos;t have a wallet? We recommend starting with Phantom for beginners. Your wallet will be used to sign transactions on the Solana blockchain.
                </p>
              </div>
            </div>
          </div>

          {/* Wallet options */}
          <div className="space-y-2">
            {walletOptions.map((wallet, index) => (
              <motion.div
                key={wallet.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Button
                  variant="outline"
                  className="w-full h-auto p-4 justify-start hover:bg-gray-50 transition-colors"
                  onClick={() => handleConnect(wallet.id)}
                  disabled={connecting !== null}
                >
                  <div className="flex items-center space-x-3 w-full">
                    <div className="text-2xl flex-shrink-0">
                      {wallet.icon}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-primary-500">
                          {wallet.name}
                        </span>
                        {getStatusBadge(wallet.status)}
                      </div>
                      <p className="text-sm text-secondary-500">
                        {wallet.description}
                      </p>
                    </div>
                    {connecting === wallet.id && (
                      <div className="flex-shrink-0">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="h-5 w-5 border-2 border-accent-500 border-t-transparent rounded-full"
                        />
                      </div>
                    )}
                  </div>
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Error message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                <span className="text-red-800 text-sm font-medium">
                  Connection Failed
                </span>
              </div>
              <p className="text-red-700 text-sm mt-1">
                {error}
              </p>
            </div>
          )}

          {/* Security note */}
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <ShieldCheckIcon className="h-4 w-4 text-gray-600 mt-0.5 flex-shrink-0" />
              <div className="text-xs text-gray-600">
                <p className="font-medium mb-1">Security Notice</p>
                <p>
                  Only connect wallets you trust. EnergyAuction will never ask for your private keys or seed phrase.
                </p>
              </div>
            </div>
          </div>

          {/* Don't have a wallet link */}
          <div className="text-center text-sm text-secondary-500">
            Don&apos;t have a wallet?{' '}
            <a 
              href="https://phantom.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent-500 hover:text-accent-600 font-medium"
            >
              Get Phantom Wallet
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}