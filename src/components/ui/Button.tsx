import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'ink';
type Size = 'sm' | 'md' | 'lg';

export const buttonVariants = ({ variant = 'primary', size = 'md', className = '' }: { variant?: Variant; size?: Size; className?: string }) =>
    cn(
        'group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 ease-out active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none',
        {
            'bg-primary text-white hover:bg-primary-ink hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(36,87,245,0.6)]': variant === 'primary',
            'bg-ink text-paper hover:bg-ink-2 hover:-translate-y-0.5': variant === 'ink',
            'bg-white/60 text-ink border border-line hover:border-ink/40 hover:bg-white': variant === 'secondary' || variant === 'outline',
            'text-ink hover:bg-ink/5': variant === 'ghost',
            'h-9 px-4 text-sm': size === 'sm',
            'h-11 px-5 text-[15px]': size === 'md',
            'h-12 px-6 text-base': size === 'lg',
        },
        className
    );

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => (
        <button ref={ref} className={buttonVariants({ variant, size, className })} {...props} />
    )
);
Button.displayName = 'Button';
