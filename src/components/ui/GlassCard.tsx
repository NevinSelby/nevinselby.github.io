import React from 'react';
import { cn } from './Button';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

// A quiet paper panel: hairline border, no heavy shadow.
export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ className, hoverEffect = false, children, ...props }, ref) => (
        <div
            ref={ref}
            className={cn('panel p-6 transition-all duration-300 ease-out', hoverEffect && 'hover:-translate-y-1 hover:border-ink/25 hover:bg-white', className)}
            {...props}
        >
            {children}
        </div>
    )
);
GlassCard.displayName = 'GlassCard';
