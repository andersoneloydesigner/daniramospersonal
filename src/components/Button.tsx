import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-sm hover:shadow-md',
    outline: 'border-2 border-black/20 text-black hover:bg-black/5',
    ghost: 'text-black hover:text-primary transition-colors',
  };

  const sizes = {
    sm: 'min-h-[44px] px-6 py-2.5 text-sm sm:text-[15px]',
    md: 'min-h-[52px] px-7 py-3.5 text-[15px] sm:text-base',
    lg: 'min-h-[54px] px-8 py-4 text-[15px] sm:text-base',
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'inline-flex items-center justify-center rounded-full font-semibold leading-none whitespace-nowrap select-none transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        fullWidth ? 'w-full' : 'w-full sm:w-auto sm:min-w-[280px]',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      <span className="inline-flex items-center justify-center whitespace-nowrap">
        {children}
      </span>
    </motion.button>
  );
}
