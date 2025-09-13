'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { WalletConnectModal } from '@/components/wallet/WalletConnectModal';
import { 
  Bars3Icon, 
  XMarkIcon,
  BoltIcon,
  ChartBarIcon,
  HomeIcon,
  CpuChipIcon,
  UserCircleIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

// TODO: LOCAL_AI_WIRING: Replace with actual wallet context
const useWallet = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  
  return {
    isConnected,
    address,
    connect: () => {
      // TODO: LOCAL_AI_WIRING: Implement actual wallet connection
      setIsConnected(true);
      setAddress('7x...' + Math.random().toString(36).substr(2, 6));
    },
    disconnect: () => {
      // TODO: LOCAL_AI_WIRING: Implement actual wallet disconnection
      setIsConnected(false);
      setAddress(null);
    }
  };
};

const navigation = [
  { name: 'Home', href: '/', icon: HomeIcon },
  { name: 'Auctions', href: '/auctions', icon: BoltIcon },
  { name: 'Dashboard', href: '/dashboard', icon: ChartBarIcon },
  { name: 'Create', href: '/create', icon: CpuChipIcon },
  { name: 'Admin', href: '/admin', icon: ShieldCheckIcon },
];

export function TopNav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const pathname = usePathname();
  const { isConnected, address, connect, disconnect } = useWallet();

  const handleWalletAction = () => {
    if (isConnected) {
      disconnect();
    } else {
      setIsWalletModalOpen(true);
    }
  };

  const handleWalletConnect = async (walletType: string) => {
    // TODO: LOCAL_AI_WIRING: Implement actual wallet connection logic
    console.log('Connecting to wallet:', walletType);
    connect();
    setIsWalletModalOpen(false);
  };

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 w-full energy-gradient shadow-lg"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <BoltIcon className="h-8 w-8 text-accent-500" />
              <span className="text-xl font-bold text-white">
                EnergyAuction
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200",
                      isActive
                        ? "bg-white/20 text-white"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Wallet Connection */}
            <div className="flex items-center space-x-4">
              {isConnected ? (
                <div className="hidden md:flex items-center space-x-3">
                  <div className="flex items-center space-x-2 bg-white/10 rounded-lg px-3 py-2">
                    <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white text-sm font-mono">
                      {address?.substring(0, 4)}...{address?.substring(address.length - 4)}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleWalletAction}
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    Disconnect
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={handleWalletAction}
                  className="btn-accent hidden md:inline-flex"
                >
                  Connect Wallet
                </Button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/20"
          >
            <div className="px-4 py-4 space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center space-x-3 px-3 py-3 rounded-lg text-base font-medium transition-colors",
                      isActive
                        ? "bg-white/20 text-white"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              
              <div className="pt-4 border-t border-white/20">
                <Button
                  onClick={handleWalletAction}
                  className={cn(
                    "w-full justify-center",
                    isConnected ? "btn-primary" : "btn-accent"
                  )}
                >
                  {isConnected ? (
                    <span className="flex items-center space-x-2">
                      <UserCircleIcon className="h-4 w-4" />
                      <span>Disconnect Wallet</span>
                    </span>
                  ) : (
                    'Connect Wallet'
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.header>

      <WalletConnectModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={handleWalletConnect}
      />
    </>
  );
}