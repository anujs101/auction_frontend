'use client';

import { HeroSection } from '@/components/home/HeroSection';
import { StatsOverview } from '@/components/home/StatsOverview';
import { RecentAuctions } from '@/components/home/RecentAuctions';
import { FeaturedSections } from '@/components/home/FeaturedSections';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function HomePage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen"
    >
      <motion.div variants={itemVariants}>
        <HeroSection />
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <StatsOverview />
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <RecentAuctions />
      </motion.div>
      
      <motion.div variants={itemVariants}>
        <FeaturedSections />
      </motion.div>
    </motion.div>
  );
}