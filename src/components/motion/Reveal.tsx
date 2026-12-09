import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useEnter } from './hooks';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/*
 * Scroll-scrubbed motion: every value here is a function of scroll position, not of time.
 * Scrolling down plays it forward, scrolling up plays it back, like dragging a video's
 * playhead. Lenis smooths the scroll itself, so these stay smooth without extra springs.
 */

/** Fades and lifts in as it scrolls into view. */
export const ScrollReveal = ({ children, className = '', as = 'div', distance = 48 }: { children: React.ReactNode; className?: string; as?: 'div' | 'li' | 'article'; distance?: number }) => {
    const { ref, progress } = useEnter('82%');
    const reduce = useReducedMotion();
    const y = useTransform(progress, [0, 1], [distance, 0]);
    const opacity = useTransform(progress, [0, 1], [0, 1]);
    const Comp = motion[as];
    return <Comp ref={ref as never} style={reduce ? undefined : { y, opacity }} className={className}>{children}</Comp>;
};

/** Text that rises out of a mask as it scrolls in. */
export const MaskText = ({ children, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => {
    const { ref, progress } = useEnter('70%');
    const reduce = useReducedMotion();
    const y = useTransform(progress, [0, 1], ['100%', '0%']);
    return (
        <span ref={ref} className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
            <motion.span className="block will-change-transform" style={reduce ? undefined : { y }}>{children}</motion.span>
        </span>
    );
};

/** A hairline that draws across as it scrolls in. */
export const DrawLine = ({ className = '' }: { className?: string }) => {
    const { ref, progress } = useEnter('70%');
    return <motion.div ref={ref} className={`h-px bg-line origin-left ${className}`} style={{ scaleX: progress }} />;
};

/** Opens an image from a narrow window to full size, and drifts it inside its frame. */
export const ImageReveal = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 45%'] });
    const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const inset = useTransform(enter, [0, 1], [14, 0]);
    const clipPath = useTransform(inset, v => `inset(${v}% ${v * 0.6}% ${v}% ${v * 0.6}% round 12px)`);
    const scale = useTransform(enter, [0, 1], [1.18, 1.04]);
    const y = useTransform(pass, [0, 1], ['-4%', '4%']);
    if (reduce) return <div className={`overflow-hidden ${className}`}>{children}</div>;
    return (
        <motion.div ref={ref} className={`overflow-hidden ${className}`} style={{ clipPath }}>
            <motion.div className="h-full will-change-transform" style={{ scale, y }}>{children}</motion.div>
        </motion.div>
    );
};

// Class names are written out in full so Tailwind can find them.
const SWAP = {
    group: {
        out: ['group-hover:translate-x-full', 'group-hover:translate-x-full group-hover:-translate-y-full'],
        in: 'group-hover:translate-x-0 group-hover:translate-y-0',
    },
    button: {
        out: ['group-hover/btn:translate-x-full', 'group-hover/btn:translate-x-full group-hover/btn:-translate-y-full'],
        in: 'group-hover/btn:translate-x-0 group-hover/btn:translate-y-0',
    },
};

/** An arrow that slips out on hover while a fresh one slides in behind it. */
export const ArrowSwap = ({ diagonal = false, inButton = false, className = 'w-4 h-4' }: { diagonal?: boolean; inButton?: boolean; className?: string }) => {
    const Icon = diagonal ? ArrowUpRight : ArrowRight;
    const cls = SWAP[inButton ? 'button' : 'group'];
    const start = diagonal ? '-translate-x-full translate-y-full' : '-translate-x-full';
    return (
        <span className={`relative inline-flex overflow-hidden shrink-0 ${className}`} aria-hidden>
            <Icon className={`w-full h-full transition-transform duration-500 ease-out ${cls.out[diagonal ? 1 : 0]}`} />
            <Icon className={`absolute inset-0 w-full h-full transition-transform duration-500 ease-out ${start} ${cls.in}`} />
        </span>
    );
};
