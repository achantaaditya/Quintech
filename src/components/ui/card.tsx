import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'gradient';
  hover?: boolean;
}

export function Card({
  children,
  variant = 'default',
  hover = false,
  className,
  ...props
}: CardProps) {
  const variants = {
    default:
      'bg-white/90 border border-slate-200/80 text-slate-900 shadow-sm dark:bg-slate-900/50 dark:border-slate-800 dark:text-white',
    glass:
      'bg-white/80 backdrop-blur-xl border border-slate-200/80 text-slate-900 shadow-sm dark:bg-white/5 dark:border-white/10 dark:text-white',
    gradient:
      'bg-white/95 border border-slate-200/90 text-slate-900 shadow-xl dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-800 dark:border-slate-700/50 dark:text-white',
  };

  return (
    <div
      className={cn(
        'rounded-2xl p-6',
        variants[variant],
        hover &&
          'transition-all duration-300 hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mb-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardContent({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mt-4 pt-4 border-t border-slate-200 dark:border-slate-800', className)} {...props}>
      {children}
    </div>
  );
}
