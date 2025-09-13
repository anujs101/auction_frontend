'use client';

import Link from 'next/link';
import { BoltIcon } from '@heroicons/react/24/outline';

const footerLinks = {
  product: [
    { name: 'Auctions', href: '/auctions' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Create Auction', href: '/create' },
    { name: 'Portfolio', href: '/portfolio' },
  ],
  company: [
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Disclaimer', href: '/disclaimer' },
  ],
  support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Documentation', href: '/docs' },
    { name: 'API Reference', href: '/api-docs' },
    { name: 'Status', href: '/status' },
  ],
};

interface FooterProps {
  variant?: 'default' | 'minimal';
}

export function Footer({ variant = 'default' }: FooterProps) {
  if (variant === 'minimal') {
    return (
      <footer className="bg-primary-500 border-t border-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <BoltIcon className="h-6 w-6 text-accent-500" />
              <span className="text-lg font-bold text-white">EnergyAuction</span>
            </Link>
            <p className="text-white/60 text-sm">
              © 2025 EnergyAuction dApp. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-primary-500 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 lg:py-16">
          <div className="xl:grid xl:grid-cols-3 xl:gap-8">
            {/* Company info */}
            <div className="space-y-4">
              <Link href="/" className="flex items-center space-x-2">
                <BoltIcon className="h-8 w-8 text-accent-500" />
                <span className="text-2xl font-bold">EnergyAuction</span>
              </Link>
              <p className="text-white/70 text-base max-w-md">
                Revolutionizing energy trading through decentralized auctions on Solana. 
                Connect energy producers with buyers in a transparent, efficient marketplace.
              </p>
              <div className="flex space-x-4">
                {/* Social links would go here */}
                <div className="flex items-center space-x-2 text-sm text-white/60">
                  <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Live on Solana Devnet</span>
                </div>
              </div>
            </div>

            {/* Links grid */}
            <div className="mt-12 xl:mt-0 xl:col-span-2">
              <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
                <div>
                  <h3 className="text-base font-semibold">Product</h3>
                  <ul className="mt-4 space-y-3">
                    {footerLinks.product.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-white/70 hover:text-white transition-colors duration-200"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold">Company</h3>
                  <ul className="mt-4 space-y-3">
                    {footerLinks.company.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-white/70 hover:text-white transition-colors duration-200"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold">Legal</h3>
                  <ul className="mt-4 space-y-3">
                    {footerLinks.legal.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-white/70 hover:text-white transition-colors duration-200"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-base font-semibold">Support</h3>
                  <ul className="mt-4 space-y-3">
                    {footerLinks.support.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-white/70 hover:text-white transition-colors duration-200"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-primary-600 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="text-white/60 text-sm">
              © 2025 EnergyAuction dApp. All rights reserved.
            </p>
            <div className="mt-4 sm:mt-0 flex items-center space-x-4 text-sm text-white/60">
              <span>Powered by Solana</span>
              <div className="h-1 w-1 bg-white/40 rounded-full"></div>
              <span>Built with Next.js</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}