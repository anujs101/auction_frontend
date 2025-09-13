'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  QuestionMarkCircleIcon,
  BoltIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  ClockIcon,
  UserGroupIcon,
  ChartBarIcon,
  WalletIcon
} from '@heroicons/react/24/outline';

const faqSections = [
  {
    title: 'Getting Started',
    icon: QuestionMarkCircleIcon,
    questions: [
      {
        question: 'What is EnergyAuction?',
        answer: 'EnergyAuction is a decentralized marketplace for renewable energy trading built on Solana. Energy producers can auction their excess renewable energy, and buyers can bid on energy tokens representing real renewable energy certificates.'
      },
      {
        question: 'How do I connect my wallet?',
        answer: 'Click the "Connect Wallet" button in the top navigation. We support popular Solana wallets like Phantom, Solflare, and Backpack. Make sure you have some SOL for transaction fees and USDC for bidding.'
      },
      {
        question: 'What tokens do I need?',
        answer: 'You need USDC to place bids on energy auctions. SOL is required for transaction fees on the Solana network. Energy tokens are minted by sellers and represent renewable energy certificates.'
      }
    ]
  },
  {
    title: 'Energy Trading',
    icon: BoltIcon,
    questions: [
      {
        question: 'How do energy auctions work?',
        answer: 'Energy producers create auctions for their renewable energy tokens. Buyers place bids specifying price per kWh and quantity. At auction end, bids are matched using a clearing price mechanism to ensure fair pricing.'
      },
      {
        question: 'What types of energy can I trade?',
        answer: 'We support various renewable energy types including Solar, Wind, Hydro, Geothermal, and Biomass. Each energy type has different characteristics and sustainability scores.'
      },
      {
        question: 'How is energy verified?',
        answer: 'All energy tokens are backed by verified renewable energy certificates (RECs). Our platform integrates with certified energy monitoring systems to ensure authenticity and prevent double-counting.'
      }
    ]
  },
  {
    title: 'Bidding & Payments',
    icon: CurrencyDollarIcon,
    questions: [
      {
        question: 'How do I place a bid?',
        answer: 'Navigate to an active auction, click "Place Bid", enter your desired price per kWh and quantity. You can also set a maximum price for automatic bidding. Your USDC will be escrowed until auction settlement.'
      },
      {
        question: 'What happens if I win a bid?',
        answer: 'Winning bids pay the clearing price (not your bid price). Energy tokens are transferred to your wallet, and the difference between your bid and clearing price is refunded automatically.'
      },
      {
        question: 'When are payments processed?',
        answer: 'Payments are processed automatically when auctions are settled. USDC is transferred from escrow to sellers, and energy tokens are distributed to winning bidders based on the clearing price mechanism.'
      }
    ]
  },
  {
    title: 'Security & Safety',
    icon: ShieldCheckIcon,
    questions: [
      {
        question: 'Is my wallet safe?',
        answer: 'Yes. EnergyAuction never stores your private keys. All transactions require your explicit approval through your wallet. We use audited smart contracts and follow security best practices.'
      },
      {
        question: 'What if a transaction fails?',
        answer: 'Failed transactions are automatically reverted, and your funds remain safe. Common causes include insufficient balance, network congestion, or auction state changes. You can retry transactions at any time.'
      },
      {
        question: 'How are disputes handled?',
        answer: 'Our smart contracts include dispute resolution mechanisms. For energy delivery issues, we work with certified energy monitoring partners. Technical disputes can be escalated to our governance system.'
      }
    ]
  }
];

const quickActions = [
  {
    title: 'Browse Auctions',
    description: 'Explore active energy auctions',
    href: '/auctions',
    icon: ChartBarIcon,
    color: 'bg-blue-50 text-blue-600 border-blue-200'
  },
  {
    title: 'Connect Wallet',
    description: 'Get started with trading',
    href: '#',
    icon: WalletIcon,
    color: 'bg-green-50 text-green-600 border-green-200'
  },
  {
    title: 'Create Auction',
    description: 'Sell your renewable energy',
    href: '/auctions/create',
    icon: BoltIcon,
    color: 'bg-yellow-50 text-yellow-600 border-yellow-200'
  },
  {
    title: 'View Dashboard',
    description: 'Track your activity',
    href: '/dashboard',
    icon: UserGroupIcon,
    color: 'bg-purple-50 text-purple-600 border-purple-200'
  }
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary-100 rounded-full">
              <QuestionMarkCircleIcon className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-primary-500 mb-4">
            Help & Support
          </h1>
          <p className="text-xl text-secondary-500 max-w-2xl mx-auto">
            Everything you need to know about trading renewable energy on our decentralized marketplace
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-primary-500 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className={`inline-flex p-2 rounded-lg mb-3 ${action.color}`}>
                      <action.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-primary-500 mb-1">
                      {action.title}
                    </h3>
                    <p className="text-sm text-secondary-500">
                      {action.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          {faqSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + sectionIndex * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="p-2 bg-primary-100 rounded-lg">
                      <section.icon className="h-5 w-5 text-primary-600" />
                    </div>
                    <span>{section.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {section.questions.map((faq, faqIndex) => (
                      <motion.div
                        key={faqIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 + sectionIndex * 0.1 + faqIndex * 0.05 }}
                        className="border-b border-gray-100 last:border-b-0 pb-4 last:pb-0"
                      >
                        <h3 className="font-semibold text-primary-500 mb-2">
                          {faq.question}
                        </h3>
                        <p className="text-secondary-500 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-r from-primary-50 to-accent-50 border-primary-200">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-primary-500 mb-4">
                Still Need Help?
              </h2>
              <p className="text-secondary-500 mb-6 max-w-2xl mx-auto">
                If you can&apos;t find what you&apos;re looking for, don&apos;t hesitate to contact our support team. is here to help you with any questions about energy trading, technical issues, or platform features.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="btn-primary">
                  Contact Support
                </Button>
                <Button variant="outline">
                  Join Community Discord
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Badge variant="secondary">24/7 Support</Badge>
                <Badge variant="secondary">Community Driven</Badge>
                <Badge variant="secondary">Technical Assistance</Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
