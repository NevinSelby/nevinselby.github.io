import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { EASE } from '../ui/motion';

/*
 * Hand-drawn marks: they draw themselves once, when they scroll into view.
 * Paths are deliberately a little wobbly so they read as pen, not as UI.
 */

const draw = (delay = 0, duration = 0.9) => ({
    hidden: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1, transition: { pathLength: { delay, duration, ease: EASE }, opacity: { delay, duration: 0.01 } } },
});

const useDrawn = (amount = 0.6) => {
    const ref = useRef<SVGSVGElement>(null);
    const inView = useInView(ref, { once: true, amount });
    return { ref, animate: inView ? 'show' : 'hidden' } as const;
};

/** A scribbled underline under the children. */
export const Squiggle = ({ children, delay = 0.6, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => {
    const { ref, animate } = useDrawn(1);
    return (
        <span className={`relative inline-block ${className}`}>
            {children}
            <svg ref={ref} aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute left-0 -bottom-2 w-full h-3 overflow-visible text-primary">
                <motion.path d="M2 9 C 30 3, 52 12, 80 7 S 130 2, 160 8 S 190 6, 198 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"
                    variants={draw(delay, 0.8)} initial="hidden" animate={animate} />
            </svg>
        </span>
    );
};

/** A paper plane whose dashed trail is drawn by the scroll itself. */
export const PaperPlane = ({ className = '' }: { className?: string }) => {
    const ref = useRef<SVGSVGElement>(null);
    const { scrollYProgress } = useScroll({ target: ref as unknown as React.RefObject<HTMLElement>, offset: ["start 95%", "start 30%"] });
    const trail = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
    const plane = useTransform(scrollYProgress, [0.75, 1], [0, 1]);
    const planeX = useTransform(scrollYProgress, [0.75, 1], [-24, 0]);
    return (
        <svg ref={ref} viewBox="0 0 220 80" className={`overflow-visible ${className}`} aria-hidden>
            <motion.path d="M4 60 C 40 70, 60 10, 100 34 S 160 52, 190 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" style={{ pathLength: trail }} />
            <motion.g style={{ opacity: plane, x: planeX }}>
                <path d="M188 16 L 214 4 L 204 30 L 198 22 Z M198 22 L 214 4" fill="var(--plane-fill, #fff)" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </motion.g>
        </svg>
    );
};
