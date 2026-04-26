import React from 'react';
import { cn } from './ui.js';

export function Container({ className, ...props }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)} {...props} />;
}

export function Section({ className, ...props }) {
  return <section className={cn('py-6 sm:py-8', className)} {...props} />;
}

