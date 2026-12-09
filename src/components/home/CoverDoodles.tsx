import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { EASE } from '@/components/ui/motion';

/*
 * Hand-drawn doodles of the things Nevin does, scattered around the cover. They draw
 * themselves on load, lean toward the pointer at different depths, and scatter outward
 * as the opening scroll begins. Decorative only.
 */

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const drawIn = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { duration: 1.2, ease: EASE, delay }, opacity: { duration: 0.01, delay } },
});

const Football = ({ d }: { d: number }) => (
    <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible">
        <motion.circle cx="24" cy="24" r="19" {...stroke} {...drawIn(d)} />
        <motion.path d="M24 15 L32 21 L29 30 L19 30 L16 21 Z M24 15 V6 M32 21 L41 18 M29 30 L34 38 M19 30 L14 38 M16 21 L7 18" {...stroke} strokeWidth={1.5} {...drawIn(d + 0.4)} />
    </svg>
);

const Basketball = ({ d }: { d: number }) => (
    <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible">
        <motion.circle cx="24" cy="24" r="19" {...stroke} {...drawIn(d)} />
        <motion.path d="M5 24 H43 M24 5 V43 M11 10 C 18 18, 18 30, 11 38 M37 10 C 30 18, 30 30, 37 38" {...stroke} strokeWidth={1.5} {...drawIn(d + 0.4)} />
    </svg>
);

const Knight = ({ d }: { d: number }) => (
    <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible">
        <motion.path d="M14 42 H36 M16 38 H34 M18 38 C 18 30, 22 27, 24 23 C 20 24, 16 25, 13 22 C 12 18, 18 12, 22 10 L21 6 L25 9 C 32 10, 35 18, 34 28 C 33 33, 33 36, 33 38" {...stroke} {...drawIn(d)} />
        <motion.circle cx="22" cy="15" r="1.4" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d + 1 }} />
    </svg>
);

const Sparkline = ({ d }: { d: number }) => (
    <svg viewBox="0 0 120 48" className="w-full h-full overflow-visible">
        <motion.path d="M2 40 L16 30 L26 35 L40 20 L52 27 L64 14 L76 22 L90 10 L102 16 L116 4" {...stroke} {...drawIn(d)} />
        <motion.circle cx="116" cy="4" r="4" fill="#2457F5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: d + 1.1, type: 'spring', stiffness: 300, damping: 12 }} />
    </svg>
);

const Terminal = ({ d }: { d: number }) => (
    <svg viewBox="0 0 56 44" className="w-full h-full overflow-visible">
        <motion.rect x="2" y="2" width="52" height="40" rx="6" {...stroke} {...drawIn(d)} />
        <motion.path d="M12 16 L20 22 L12 28 M24 30 H36" {...stroke} {...drawIn(d + 0.5)} />
    </svg>
);

type Spot = { key: string; El: React.FC<{ d: number }>; left: string; top: string; w: number; depth: number; tilt: number; out: [number, number] };

// Placed in the margins around the name and the board, so nothing sits on text.
const SPOTS: Spot[] = [
    { key: 'football', El: Football, left: '50%', top: '15%', w: 54, depth: 1.2, tilt: -8, out: [-60, -80] },
    { key: 'knight', El: Knight, left: '90%', top: '13%', w: 58, depth: 0.8, tilt: 6, out: [80, -70] },
    { key: 'spark', El: Sparkline, left: '22%', top: '14%', w: 120, depth: 0.6, tilt: -4, out: [-90, 60] },
    { key: 'basketball', El: Basketball, left: '34%', top: '84%', w: 50, depth: 1.4, tilt: 10, out: [0, 90] },
    { key: 'terminal', El: Terminal, left: '48%', top: '77%', w: 56, depth: 1, tilt: -6, out: [90, 70] },
];

const Doodle = ({ s, i, mx, my, exit }: { s: Spot; i: number; mx: MotionValue<number>; my: MotionValue<number>; exit: MotionValue<number> }) => {
    const x = useTransform([mx, exit] as MotionValue<number>[], ([m, e]: number[]) => m * 46 * s.depth + e * s.out[0]);
    const y = useTransform([my, exit] as MotionValue<number>[], ([m, e]: number[]) => m * 34 * s.depth + e * s.out[1]);
    const rotate = useTransform(mx, m => s.tilt + m * 10 * s.depth);
    const opacity = useTransform(exit, [0, 1], [1, 0]);
    const scale = useTransform(exit, [0, 1], [1, 1.35]);
    return (
        <motion.div className="absolute text-ink/60" style={{ left: s.left, top: s.top, width: s.w, height: s.w * (s.key === 'spark' ? 0.4 : 1), x, y, rotate, opacity, scale }}>
            <s.El d={0.9 + i * 0.15} />
        </motion.div>
    );
};

/** `exit` goes 0 → 1 as the visitor starts scrolling. */
export const CoverDoodles = ({ exit }: { exit: MotionValue<number> }) => {
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
    const my = useSpring(rawY, { stiffness: 60, damping: 18 });
    useEffect(() => {
        const move = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            rawX.set(e.clientX / window.innerWidth - 0.5);
            rawY.set(e.clientY / window.innerHeight - 0.5);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
    }, [rawX, rawY]);
    return (
        <div aria-hidden className="absolute inset-0 pointer-events-none hidden md:block">
            {SPOTS.map((s, i) => <Doodle key={s.key} s={s} i={i} mx={mx} my={my} exit={exit} />)}
        </div>
    );
};
