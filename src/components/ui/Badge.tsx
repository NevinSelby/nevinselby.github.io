import React from 'react';
import { cn } from './Button';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'outline' | 'accent';
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className = '' }) => (
    <span className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variant === 'accent' ? 'bg-primary-soft text-primary-ink border-primary/20' : 'bg-white/60 text-ink-2 border-line',
        className
    )}>
        {children}
    </span>
);
