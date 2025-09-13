'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  DocumentTextIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const sections = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    icon: DocumentTextIcon,
    content: [
      'By accessing and using EnergyAuction ("the Platform"), you accept and agree to be bound by the terms and provision of this agreement.',
      'If you do not agree to abide by the above, please do not use this service.',
      'These terms apply to all users of the Platform, including energy producers, buyers, and visitors.'
    ]
  },
  {
    id: 'platform-description',
    title: 'Platform Description',
    icon: InformationCircleIcon,
    content: [
      'EnergyAuction is a decentralized marketplace built on the Solana blockchain for trading renewable energy certificates and tokens.',
      'The Platform facilitates auctions where energy producers can sell renewable energy tokens and buyers can bid on these tokens.',
      'All transactions are executed through smart contracts on the Solana blockchain and are immutable once confirmed.'
    ]
  },
  {
    id: 'user-responsibilities',
    title: 'User Responsibilities',
    icon: ShieldCheckIcon,
    content: [
      'Users must maintain the security of their wallet private keys and seed phrases.',
      'Users are responsible for all transactions initiated from their connected wallets.',
      'Energy producers must ensure the authenticity and accuracy of their renewable energy certificates.',
      'Users must comply with all applicable laws and regulations in their jurisdiction.',
      'Users must not engage in market manipulation, fraud, or other illegal activities.'
    ]
  },
  {
    id: 'risks',
    title: 'Risks and Disclaimers',
    icon: ExclamationTriangleIcon,
    content: [
      'Cryptocurrency and blockchain transactions carry inherent risks including but not limited to price volatility, technical failures, and regulatory changes.',
      'The Platform does not guarantee the delivery of physical energy corresponding to energy tokens.',
      'Smart contract risks include potential bugs, exploits, or unexpected behavior.',
      'Network congestion may cause transaction delays or failures.',
      'The Platform is provided "as is" without warranties of any kind.'
    ]
  },
  {
    id: 'energy-tokens',
    title: 'Energy Tokens and Certificates',
    icon: ClockIcon,
    content: [
      'Energy tokens represent renewable energy certificates (RECs) and do not constitute ownership of physical energy.',
      'The Platform relies on third-party verification systems for energy certificate authenticity.',
      'Energy tokens may have expiration dates or other restrictions based on underlying certificates.',
      'The Platform does not guarantee the environmental impact or carbon offset value of energy tokens.',
      'Users should conduct their own due diligence on energy certificates before trading.'
    ]
  },
  {
    id: 'fees',
    title: 'Fees and Payments',
    icon: DocumentTextIcon,
    content: [
      'The Platform may charge fees for auction creation, bidding, or other services.',
      'All fees are clearly disclosed before transaction confirmation.',
      'Blockchain transaction fees (gas fees) are separate from Platform fees and are paid to network validators.',
      'Fees are subject to change with reasonable notice to users.',
      'Refunds are processed according to the specific terms of each auction.'
    ]
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    icon: ShieldCheckIcon,
    content: [
      'The Platform and its original content, features, and functionality are owned by EnergyAuction and are protected by international copyright, trademark, and other intellectual property laws.',
      'Users retain ownership of their energy certificates and related data.',
      'Users grant the Platform a license to display and process their auction data for Platform operations.',
      'Users must not infringe on the intellectual property rights of others when using the Platform.'
    ]
  },
  {
    id: 'privacy',
    title: 'Privacy and Data',
    icon: InformationCircleIcon,
    content: [
      'The Platform collects minimal personal data necessary for operation.',
      'Blockchain transactions are public and immutable by design.',
      'The Platform does not store private keys or sensitive wallet information.',
      'Users can request deletion of off-chain personal data in accordance with applicable privacy laws.',
      'Third-party integrations may have their own privacy policies.'
    ]
  },
  {
    id: 'termination',
    title: 'Termination',
    icon: ExclamationTriangleIcon,
    content: [
      'Users may stop using the Platform at any time.',
      'The Platform reserves the right to suspend or terminate access for violations of these terms.',
      'Termination does not affect existing blockchain transactions or smart contract obligations.',
      'Users remain responsible for any outstanding obligations after termination.',
      'Certain provisions of these terms survive termination.'
    ]
  },
  {
    id: 'governing-law',
    title: 'Governing Law',
    icon: DocumentTextIcon,
    content: [
      'These terms are governed by and construed in accordance with applicable laws.',
      'Disputes will be resolved through binding arbitration where legally permissible.',
      'Users consent to the jurisdiction of competent courts for enforcement of arbitration awards.',
      'If any provision of these terms is found unenforceable, the remaining provisions remain in effect.',
      'These terms constitute the entire agreement between users and the Platform.'
    ]
  }
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary-100 rounded-full">
              <DocumentTextIcon className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-primary-500 mb-4">
            Terms of Service
          </h1>
          <p className="text-xl text-secondary-500 max-w-2xl mx-auto">
            Please read these terms carefully before using the EnergyAuction platform
          </p>
          <div className="mt-6 flex justify-center">
            <Badge variant="secondary" className="text-sm">
              Last Updated: September 13, 2024
            </Badge>
          </div>
        </motion.div>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-yellow-800 mb-2">
                    Important Legal Notice
                  </h3>
                  <p className="text-yellow-700 text-sm leading-relaxed">
                    These terms constitute a legally binding agreement. By using EnergyAuction, 
                    you acknowledge that you have read, understood, and agree to be bound by these terms. 
                    Cryptocurrency trading involves significant risks. Please ensure you understand 
                    these risks before participating.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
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
                  <div className="space-y-4">
                    {section.content.map((paragraph, paragraphIndex) => (
                      <p 
                        key={paragraphIndex}
                        className="text-secondary-500 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-r from-primary-50 to-accent-50 border-primary-200">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-primary-500 mb-4">
                Questions About These Terms?
              </h2>
              <p className="text-secondary-500 mb-6 max-w-2xl mx-auto">
                If you have any questions about these Terms of Service, please contact our legal team. 
                We&apos;re committed to protecting your privacy and ensuring secure transactions. If you have any questions, please don&apos;t hesitate to reach out to us.
              </p>
              <div className="space-y-2 text-sm text-secondary-500">
                <p>
                  <strong>Email:</strong> legal@energyauction.com
                </p>
                <p>
                  <strong>Response Time:</strong> Within 48 hours
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Version History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Version History</CardTitle>
              <CardDescription>
                Track changes to our Terms of Service
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div>
                    <span className="font-medium text-primary-500">Version 1.0</span>
                    <span className="text-sm text-secondary-500 ml-2">Initial release</span>
                  </div>
                  <Badge variant="secondary">September 13, 2024</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
