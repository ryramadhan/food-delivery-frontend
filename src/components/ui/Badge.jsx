import React from 'react';
import { cn } from './ui.js';

const variants = {
  default: 'bg-[#1a1a1a] text-[#a1a1a1]',
  brand: 'bg-white text-[#0a0a0a]',
  success: 'bg-[#222222] text-white',
  warning: 'bg-[#1a1a1a] text-[#a1a1a1]',
  danger: 'bg-[#1a1a1a] text-[#555555] line-through',
  rating: 'bg-[#1a1a1a] text-white border border-[#3a3a3a]'
};

export function Badge({ className, variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

