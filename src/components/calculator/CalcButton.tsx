import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
interface CalcButtonProps {
  value: string;
  onClick: (value: string) => void;
  className?: string;
  variant?: 'number' | 'operator' | 'equals' | 'clear' | 'delete';
}
export function CalcButton({ value, onClick, className, variant = 'number' }: CalcButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'number':
        return 'bg-gradient-retro-purple hover:shadow-neon-magenta border-purple-500/50 text-white';
      case 'operator':
        return 'bg-gradient-retro-orange hover:shadow-neon-orange border-orange-500/50 text-white';
      case 'equals':
        return 'bg-gradient-retro-lime hover:shadow-neon-lime border-lime-500/50 text-black font-bold';
      case 'clear':
        return 'bg-gradient-retro-magenta hover:shadow-neon-magenta border-magenta-500/50 text-white';
      case 'delete':
        return 'bg-gradient-retro-magenta hover:shadow-neon-magenta border-magenta-500/50 text-white';
      default:
        return 'bg-gradient-retro-purple hover:shadow-neon-magenta border-purple-500/50 text-white';
    }
  };
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Button
        onClick={() => onClick(value)}
        className={cn(
          'min-h-16 md:min-h-20 w-full text-xl md:text-2xl font-pixel border-4 rounded-2xl',
          'transition-all duration-200 shadow-lg',
          'hover:brightness-110 active:brightness-90',
          getVariantStyles(),
          className
        )}
      >
        {value}
      </Button>
    </motion.div>
  );
}