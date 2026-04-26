import React from 'react';
import { cn } from './ui.js';

export const Input = React.forwardRef(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'h-11 w-full rounded-xl border border-[#2a2a2a] bg-[#111111] px-3 text-sm text-white outline-none transition ' +
        'placeholder:text-[#555555] focus:ring-2 focus:ring-[#555555] focus:border-[#555555]',
      className
    )}
    {...props}
  />
));

Input.displayName = 'Input';

