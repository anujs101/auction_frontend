'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  HomeIcon,
  MagnifyingGlassIcon,
  BoltIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const quickLinks = [
  {
    title: 'Home',
    description: 'Return to homepage',
    href: '/',
    icon: HomeIcon,
    color: 'bg-blue-50 text-blue-600 border-blue-200'
  },
  {
    title: 'Browse Auctions',
    description: 'Explore energy auctions',
    href: '/auctions',
    icon: ChartBarIcon,
    color: 'bg-green-50 text-green-600 border-green-200'
  },
  {
    title: 'Create Auction',
    description: 'Sell your energy',
    href: '/auctions/create',
    icon: BoltIcon,
    color: 'bg-yellow-50 text-yellow-600 border-yellow-200'
  },
  {
    title: 'Help Center',
    description: 'Get support',
    href: '/help',
    icon: MagnifyingGlassIcon,
    color: 'bg-purple-50 text-purple-600 border-purple-200'
  }
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-8xl sm:text-9xl font-bold text-primary-200 select-none"
            >
              404
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <BoltIcon className="h-16 w-16 text-accent-500" />
            </motion.div>
          </div>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-primary-500 mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-secondary-500 mb-2">
            The energy you&apos;re looking for seems to have been consumed!
          </p>
          <p className="text-secondary-500">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold text-primary-500 mb-6">
            Where would you like to go?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Link href={link.href}>
                  <Card className="hover:shadow-md transition-all duration-200 hover:scale-105 cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${link.color}`}>
                          <link.icon className="h-5 w-5" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-semibold text-primary-500">
                            {link.title}
                          </h3>
                          <p className="text-sm text-secondary-500">
                            {link.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            onClick={() => window.history.back()}
            variant="outline"
            className="mr-4"
          >
            Go Back
          </Button>
          <Link href="/">
            <Button className="btn-primary">
              <HomeIcon className="h-4 w-4 mr-2" />
              Go Home
            </Button>
          </Link>
        </motion.div>

        {/* Fun Energy Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-r from-primary-50 to-accent-50 border-primary-200">
            <CardContent className="p-6">
              <h3 className="font-semibold text-primary-500 mb-2">
                💡 Did you know?
              </h3>
              <p className="text-sm text-secondary-500">
                Solar energy is the most abundant energy resource on Earth. 
                In just one hour, the sun provides enough energy to power the entire world for a year!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
