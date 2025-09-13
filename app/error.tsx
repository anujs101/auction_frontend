'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ExclamationTriangleIcon,
  HomeIcon,
  ArrowPathIcon,
  BugAntIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error);
  }, [error]);

  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full text-center">
        {/* Error Icon Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <motion.div
            animate={{ 
              rotate: [0, -5, 5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="flex justify-center mb-6"
          >
            <div className="p-6 bg-red-100 rounded-full">
              <ExclamationTriangleIcon className="h-16 w-16 text-red-600" />
            </div>
          </motion.div>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-primary-500 mb-4">
            Something went wrong!
          </h1>
          <p className="text-lg text-secondary-500 mb-2">
            An unexpected error occurred while processing your request.
          </p>
          <p className="text-secondary-500">
            We&apos;re sorry, but something went wrong. Our team has been notified and we&apos;re working on a fix.
          </p>
        </motion.div>

        {/* Error Details (Development Only) */}
        {isDevelopment && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-4 text-left">
                <div className="flex items-start space-x-2 mb-3">
                  <BugAntIcon className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-red-800 mb-1">
                      Development Error Details
                    </h3>
                    <p className="text-sm text-red-700 mb-2">
                      This information is only shown in development mode.
                    </p>
                  </div>
                </div>
                <div className="bg-red-100 rounded-lg p-3 font-mono text-sm text-red-800 overflow-auto">
                  <div className="mb-2">
                    <strong>Error:</strong> {error.message}
                  </div>
                  {error.digest && (
                    <div className="mb-2">
                      <strong>Digest:</strong> {error.digest}
                    </div>
                  )}
                  {error.stack && (
                    <div>
                      <strong>Stack:</strong>
                      <pre className="mt-1 whitespace-pre-wrap text-xs">
                        {error.stack}
                      </pre>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8 space-y-4"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={reset}
              className="btn-primary flex items-center"
            >
              <ArrowPathIcon className="h-4 w-4 mr-2" />
              Try Again
            </Button>
            <Link href="/">
              <Button variant="outline" className="w-full sm:w-auto">
                <HomeIcon className="h-4 w-4 mr-2" />
                Go Home
              </Button>
            </Link>
          </div>
          
          <p className="text-sm text-secondary-500">
            If the problem persists, please contact our support team.
          </p>
        </motion.div>

        {/* Quick Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-lg font-semibold text-primary-500 mb-4">
            Or try these pages:
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link href="/auctions">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <h3 className="font-medium text-primary-500 text-sm">
                    Browse Auctions
                  </h3>
                  <p className="text-xs text-secondary-500 mt-1">
                    Explore energy markets
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/dashboard">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <h3 className="font-medium text-primary-500 text-sm">
                    Dashboard
                  </h3>
                  <p className="text-xs text-secondary-500 mt-1">
                    View your activity
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/help">
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <h3 className="font-medium text-primary-500 text-sm">
                    Help Center
                  </h3>
                  <p className="text-xs text-secondary-500 mt-1">
                    Get support
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </motion.div>

        {/* Error ID for Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-gray-50 border-gray-200">
            <CardContent className="p-4">
              <h3 className="font-medium text-gray-700 mb-2">
                Need to contact support?
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                Please include this error ID in your message:
              </p>
              <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono text-gray-800">
                {error.digest || `ERR_${Date.now()}`}
              </code>
              <div className="mt-3 text-xs text-gray-500">
                <p>Email: support@energyauction.com</p>
                <p>Response time: Within 24 hours</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
