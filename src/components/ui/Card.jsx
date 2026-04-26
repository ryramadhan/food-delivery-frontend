import React from 'react';
import { cn } from './ui.js';

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#2a2a2a] bg-[#111111] shadow-sm',
        'transition-colors duration-100 hover:border-[#3a3a3a]',
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return <div className={cn('p-4 pb-0', className)} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <div className={cn('p-4', className)} {...props} />;
}

