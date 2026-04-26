import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from './ui.js';

const styles = {
  base:
    'inline-flex items-center justify-center gap-2 rounded-xl text-sm transition-colors duration-100 ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 ' +
    'disabled:cursor-not-allowed disabled:opacity-70 disabled:pointer-events-none',
  variant: {
    primary: 'bg-[#1a1a1a] text-white font-semibold border border-[#3a3a3a] shadow-sm hover:bg-[#2a2a2a] hover:border-[#4a4a4a] active:scale-[0.97] min-h-[44px]',
    secondary: 'bg-transparent text-white font-medium border border-[#3a3a3a] hover:bg-[#1a1a1a] hover:border-[#4a4a4a] min-h-[44px]',
    outline: 'bg-transparent border-2 border-[#3a3a3a] text-white font-semibold hover:bg-[#1a1a1a] min-h-[44px]',
    danger: 'bg-[#1a1a1a] text-[#555555] border border-[#2a2a2a] font-medium cursor-not-allowed opacity-70 min-h-[44px]',
    ghost: 'bg-transparent text-[#a1a1a1] hover:text-white font-medium'
  },
  size: {
    sm: 'h-9 px-3 text-sm',
    md: 'h-11 px-4 text-sm',
    lg: 'h-12 px-6 text-base'
  }
};

export const Button = React.forwardRef(
  ({ className, variant = 'primary', size = 'md', isLoading = false, leftIcon, rightIcon, fullWidth = false, type = 'button', children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        styles.base,
        styles.variant[variant],
        styles.size[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : leftIcon}
      <span className={cn(isLoading && 'opacity-50')}>{children}</span>
      {!isLoading && rightIcon}
    </button>
  )
);

Button.displayName = 'Button';

