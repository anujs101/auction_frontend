'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TimerProps {
  endTime: Date;
  onExpire?: () => void;
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  className?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

const calculateTimeLeft = (endTime: Date): TimeLeft => {
  const total = endTime.getTime() - Date.now();
  
  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }

  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((total % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, total };
};

export function Timer({ 
  endTime, 
  onExpire, 
  size = 'md', 
  showLabels = true,
  className 
}: TimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(endTime));
  const [hasExpired, setHasExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft(endTime);
      setTimeLeft(newTimeLeft);

      if (newTimeLeft.total <= 0 && !hasExpired) {
        setHasExpired(true);
        onExpire?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, onExpire, hasExpired]);

  const isNearEnd = timeLeft.total <= 60 * 60 * 1000; // Less than 1 hour
  const isCritical = timeLeft.total <= 5 * 60 * 1000; // Less than 5 minutes

  const sizeClasses = {
    sm: {
      container: 'text-sm',
      number: 'text-base',
      label: 'text-xs'
    },
    md: {
      container: 'text-base',
      number: 'text-lg',
      label: 'text-sm'
    },
    lg: {
      container: 'text-lg',
      number: 'text-2xl lg:text-3xl',
      label: 'text-base'
    }
  };

  if (hasExpired || timeLeft.total <= 0) {
    return (
      <div className={cn("text-red-600 font-medium", sizeClasses[size].container, className)}>
        <span role="timer" aria-live="polite" aria-atomic="true">
          Auction Ended
        </span>
      </div>
    );
  }

  const formatTimeUnit = (value: number): string => {
    return value.toString().padStart(2, '0');
  };

  // For very short timers, show only minutes and seconds
  const showDays = timeLeft.days > 0;
  const showHours = timeLeft.hours > 0 || showDays;

  return (
    <div 
      className={cn(
        "font-mono select-none",
        sizeClasses[size].container,
        isCritical && "animate-pulse-accent text-red-600",
        isNearEnd && !isCritical && "text-orange-600",
        className
      )}
      role="timer"
      aria-live="polite"
      aria-atomic="true"
      aria-label={`Time remaining: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds`}
    >
      <div className="flex items-center space-x-1 lg:space-x-2">
        {showDays && (
          <>
            <motion.div 
              key={timeLeft.days}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <div className={cn("font-bold", sizeClasses[size].number)}>
                {formatTimeUnit(timeLeft.days)}
              </div>
              {showLabels && (
                <div className={cn("text-secondary-500", sizeClasses[size].label)}>
                  day{timeLeft.days !== 1 ? 's' : ''}
                </div>
              )}
            </motion.div>
            <div className={cn("font-bold", sizeClasses[size].number)}>:</div>
          </>
        )}

        {showHours && (
          <>
            <motion.div 
              key={timeLeft.hours}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <div className={cn("font-bold", sizeClasses[size].number)}>
                {formatTimeUnit(timeLeft.hours)}
              </div>
              {showLabels && (
                <div className={cn("text-secondary-500", sizeClasses[size].label)}>
                  hour{timeLeft.hours !== 1 ? 's' : ''}
                </div>
              )}
            </motion.div>
            <div className={cn("font-bold", sizeClasses[size].number)}>:</div>
          </>
        )}

        <motion.div 
          key={timeLeft.minutes}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <div className={cn("font-bold", sizeClasses[size].number)}>
            {formatTimeUnit(timeLeft.minutes)}
          </div>
          {showLabels && (
            <div className={cn("text-secondary-500", sizeClasses[size].label)}>
              min{timeLeft.minutes !== 1 ? 's' : ''}
            </div>
          )}
        </motion.div>

        <div className={cn("font-bold", sizeClasses[size].number)}>:</div>

        <motion.div 
          key={timeLeft.seconds}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <div className={cn("font-bold", sizeClasses[size].number)}>
            {formatTimeUnit(timeLeft.seconds)}
          </div>
          {showLabels && (
            <div className={cn("text-secondary-500", sizeClasses[size].label)}>
              sec{timeLeft.seconds !== 1 ? 's' : ''}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}