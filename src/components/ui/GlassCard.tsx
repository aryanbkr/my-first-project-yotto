'use client';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const GlassCard = ({ title, children, className, delay = 0 }: GlassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, translateY: -5 }}
      className={cn(
        "relative overflow-hidden rounded-2xl glass-card p-6",
        className
      )}
    >
      <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 transition duration-300 hover:opacity-100 blur-xl" />
      
      <div className="relative z-10">
        {title && <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>}
        <div className="text-gray-300">
          {children}
        </div>
      </div>
    </motion.div>
  );
};
