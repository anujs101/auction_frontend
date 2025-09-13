'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  PlusCircleIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: PlusCircleIcon,
    title: 'Create Energy Auctions',
    description: 'Energy producers can easily mint tokens and create auctions for their renewable energy supply.',
    cta: 'Start Creating',
    href: '/create',
    color: 'from-green-500 to-emerald-600'
  },
  {
    icon: ChartBarIcon,
    title: 'Track Your Portfolio',
    description: 'Monitor your energy investments, bidding activity, and returns in one comprehensive dashboard.',
    cta: 'View Dashboard',
    href: '/dashboard',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Verified & Secure',
    description: 'All energy sources are verified with certifications and secured by Solana blockchain technology.',
    cta: 'Learn More',
    href: '/verification',
    color: 'from-purple-500 to-violet-600'
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Transparent Pricing',
    description: 'Fair market pricing with real-time bidding, transparent fees, and instant USDC settlements.',
    cta: 'See Pricing',
    href: '/pricing',
    color: 'from-amber-500 to-orange-600'
  }
];

export function FeaturedSections() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-bold text-primary-500"
          >
            Why Choose EnergyAuction?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-xl text-secondary-500 max-w-3xl mx-auto"
          >
            Join the future of energy trading with transparent auctions, 
            verified renewable sources, and instant blockchain settlements
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300" 
                     style={{
                       background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`
                     }}>
                </div>
                
                <div className="relative p-8 lg:p-10">
                  <div className="flex items-start space-x-4">
                    <div className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl lg:text-2xl font-bold text-primary-500 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-secondary-500 text-lg leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      
                      <Button 
                        asChild
                        variant="outline"
                        className="border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white group-hover:border-accent-500 group-hover:text-accent-500 group-hover:hover:bg-accent-500 transition-all duration-300"
                      >
                        <Link href={feature.href}>
                          {feature.cta}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call-to-action section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-8 lg:p-12 text-white"
        >
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Ready to Start Trading Energy?
          </h3>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of users already trading renewable energy tokens 
            on the most transparent marketplace
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-primary-500 hover:bg-neutral-100 text-lg px-8 py-4 w-full sm:w-auto"
              asChild
            >
              <Link href="/auctions">
                Browse Auctions
              </Link>
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-white text-primary-500 bg-white hover:bg-primary-500 hover:text-white text-lg px-8 py-4 w-full sm:w-auto"
              asChild
            >
              <Link href="/create">
                Create Auction
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}