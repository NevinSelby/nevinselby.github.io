import { useRef } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';

/*
 * The drawing behind the opening sequence. Everything is a function of `p`, the hero's
 * scroll progress (0–1), so the scene plays and rewinds with the scroll.
 *
 *   Act 1  0.10–0.40  a pitch draws itself and a shot curls into the goal,  (Plus100)
 *                     then a court replaces it and a jump shot drops in
 *   Act 2  0.40–0.68  the pitch gives way to a backtest chart               (beating the market)
 *   Act 3  0.68–1.00  the chart gives way to a terminal typing out a deploy (Zion Cloud)
 *
 * Numbers in the chart and terminal are Nevin's own: from his X thread and his resume.
 */

const INK = 'currentColor';
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const span = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

const SHOT = 'M330 540 C 520 560, 760 180, 944 340';
const JUMPER = 'M300 500 C 430 90, 760 90, 858 336';
const STRATEGY = 'M90 560 L150 520 L200 538 L255 470 L305 492 L360 420 L405 452 L462 380 L520 398 L572 330 L622 350 L680 290 L732 306 L790 236 L842 256 L910 186';
const INDEX = 'M90 560 L150 532 L200 560 L255 500 L305 542 L360 470 L405 522 L462 452 L520 482 L572 422 L622 458 L680 384 L732 424 L790 334 L842 364 L910 284';

const CODE = [
    { text: '$ vertex pipeline run --model gemini-tools', tone: 'ink' },
    { text: '  ✓ deployed: 40% faster than the old way', tone: 'ok' },
    { text: '  ✓ latency down 35%, uptime 99.8%', tone: 'ok' },
    { text: '$ ', tone: 'ink' },
];

/** A point that travels along a path as `t` goes 0 → 1. */
const useAlong = (path: React.RefObject<SVGPathElement | null>, t: MotionValue<number>) => {
    const at = (v: number) => {
        const el = path.current;
        if (!el) return { x: 0, y: 0 };
        return el.getPointAtLength(clamp01(v) * el.getTotalLength());
    };
    return { x: useTransform(t, v => at(v).x), y: useTransform(t, v => at(v).y) };
};

const Pitch = ({ p }: { p: MotionValue<number> }) => {
    const draw = useTransform(p, [0.11, 0.18], [0, 1]);
    const fade = useTransform(p, [0.26, 0.29], [1, 0]);
    const shotT = useTransform(p, v => span(v, 0.17, 0.245));
    const shot = useRef<SVGPathElement>(null);
    const ball = useAlong(shot, shotT);
    const spin = useTransform(shotT, [0, 1], [0, 540]);
    const ballIn = useTransform(p, [0.16, 0.175], [0, 1]);
    const net = useTransform(p, [0.24, 0.25, 0.27], [0, 1, 0.6]);
    const bars = [
        { label: 'H', h: 120, at: 0.2 },
        { label: 'D', h: 58, at: 0.21 },
        { label: 'A', h: 44, at: 0.22 },
    ];
    return (
        <motion.g style={{ opacity: fade }}>
            <g fill="none" stroke={INK} strokeWidth="1.6" opacity="0.55">
                {[
                    'M60 90 H940 V610 H60 Z', 'M500 90 V610', 'M60 215 H200 V485 H60', 'M940 215 H800 V485 H940',
                    'M60 290 H112 V410 H60', 'M940 290 H888 V410 H940', 'M940 312 H962 V388 H940',
                ].map(d => <motion.path key={d} d={d} style={{ pathLength: draw }} />)}
                <motion.circle cx="500" cy="350" r="72" style={{ pathLength: draw }} />
            </g>
            {/* The goal flashes when the ball goes in. */}
            <motion.rect x="940" y="312" width="22" height="76" fill="#2457F5" style={{ opacity: net }} />
            <path ref={shot} d={SHOT} fill="none" stroke="none" />
            <motion.path d={SHOT} fill="none" stroke={INK} strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" style={{ pathLength: shotT, opacity: ballIn }} />
            <motion.g style={{ x: ball.x, y: ball.y, opacity: ballIn }}>
                <motion.g style={{ rotate: spin }}>
                    <circle r="15" fill="#FAF8F4" stroke={INK} strokeWidth="2" />
                    <path d="M0 -6 L5.7 -1.9 L3.5 4.9 L-3.5 4.9 L-5.7 -1.9 Z" fill={INK} />
                </motion.g>
            </motion.g>
            {/* Model odds for the match: illustrative bars, not a real prediction. */}
            <g transform="translate(120 470)">
                {bars.map((b, i) => <Bar key={b.label} p={p} at={b.at} h={b.h} x={i * 34} label={b.label} />)}
            </g>
        </motion.g>
    );
};


/** Half a basketball court; a jump shot arcs in and the rim lights up. */
const Court = ({ p }: { p: MotionValue<number> }) => {
    const show = useTransform(p, [0.28, 0.3, 0.38, 0.42], [0, 1, 1, 0]);
    const draw = useTransform(p, [0.28, 0.32], [0, 1]);
    const shotT = useTransform(p, v => span(v, 0.31, 0.365));
    const shot = useRef<SVGPathElement>(null);
    const ball = useAlong(shot, shotT);
    const spin = useTransform(shotT, [0, 1], [0, 420]);
    const ballIn = useTransform(p, [0.305, 0.315, 0.37, 0.375], [0, 1, 1, 0]);
    const swish = useTransform(p, [0.362, 0.37, 0.39], [0, 1, 0.5]);
    const net = useTransform(p, [0.362, 0.37, 0.38], [0, 6, 0]);
    return (
        <motion.g style={{ opacity: show }}>
            <g fill="none" stroke={INK} strokeWidth="1.6" opacity="0.55">
                {[
                    'M60 90 H940 V610 H60 Z', 'M940 270 H720 V430 H940', 'M60 290 A 60 60 0 0 1 60 410',
                    'M940 120 H830 A 232 232 0 0 0 830 580 H940', 'M720 290 A 60 60 0 0 0 720 410', 'M888 300 V400',
                ].map(d => <motion.path key={d} d={d} style={{ pathLength: draw }} />)}
            </g>
            {/* Rim and net. */}
            <motion.circle cx="866" cy="350" r="18" fill="none" stroke="#2457F5" strokeWidth="3" style={{ opacity: draw }} />
            <motion.circle cx="866" cy="350" r="24" fill="#2457F5" style={{ opacity: useTransform(swish, v => v * 0.25) }} />
            <motion.path d="M850 352 L856 378 L866 384 L876 378 L882 352" fill="none" stroke={INK} strokeWidth="1.4" opacity="0.5" style={{ y: net }} />
            <path ref={shot} d={JUMPER} fill="none" stroke="none" />
            <motion.path d={JUMPER} fill="none" stroke={INK} strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" style={{ pathLength: shotT, opacity: ballIn }} />
            <motion.g style={{ x: ball.x, y: ball.y, opacity: ballIn }}>
                <motion.g style={{ rotate: spin }}>
                    <circle r="16" fill="#FAF8F4" stroke={INK} strokeWidth="2" />
                    <path d="M-16 0 H16 M0 -16 V16 M-11 -11 C -4 -4, -4 4, -11 11 M11 -11 C 4 -4, 4 4, 11 11" fill="none" stroke={INK} strokeWidth="1.5" />
                </motion.g>
            </motion.g>
        </motion.g>
    );
};

const Bar = ({ p, at, h, x, label }: { p: MotionValue<number>; at: number; h: number; x: number; label: string }) => {
    const grow = useTransform(p, [at, at + 0.025], [0, 1]);
    return (
        <g transform={`translate(${x} 0)`}>
            <motion.rect x="0" y={-h} width="22" height={h} rx="3" fill={label === 'H' ? '#2457F5' : INK} opacity={label === 'H' ? 1 : 0.25}
                style={{ scaleY: grow, originY: 1, transformBox: 'fill-box' }} />
            <motion.text x="11" y="22" textAnchor="middle" fontSize="15" fontFamily="Martian Mono, monospace" fill={INK} style={{ opacity: useTransform(grow, v => v * 0.6) }}>{label}</motion.text>
        </g>
    );
};

const Chart = ({ p }: { p: MotionValue<number> }) => {
    const show = useTransform(p, [0.4, 0.46, 0.66, 0.71], [0, 1, 1, 0]);
    const draw = useTransform(p, [0.45, 0.62], [0, 1]);
    const line = useRef<SVGPathElement>(null);
    const dot = useAlong(line, draw);
    const labels = useTransform(p, [0.6, 0.64], [0, 1]);
    return (
        <motion.g style={{ opacity: show }}>
            <g stroke={INK} strokeWidth="1" opacity="0.18">
                {[160, 260, 360, 460, 560].map(y => <line key={y} x1="90" x2="910" y1={y} y2={y} strokeDasharray="3 7" />)}
            </g>
            <text x="90" y="128" fontSize="14" fontFamily="Martian Mono, monospace" fill={INK} opacity="0.55">ANNUAL RETURN AFTER COSTS · SINCE 2000</text>
            <motion.path d={INDEX} fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="2.2" strokeDasharray="6 6" style={{ pathLength: draw }} />
            <path ref={line} d={STRATEGY} fill="none" stroke="none" />
            <motion.path d={STRATEGY} fill="none" stroke="#2457F5" strokeWidth="3.2" strokeLinejoin="round" style={{ pathLength: draw }} />
            <motion.circle r="7" fill="#2457F5" style={{ x: dot.x, y: dot.y }} />
            <motion.g style={{ opacity: labels }} fontFamily="Switzer, sans-serif">
                <text x="922" y="182" fontSize="22" fontWeight="600" fill="#2457F5">9.6%</text>
                <text x="922" y="204" fontSize="13" fill={INK} opacity="0.6">stepping aside</text>
                <text x="922" y="282" fontSize="22" fontWeight="600" fill={INK} opacity="0.55">8.0%</text>
                <text x="922" y="304" fontSize="13" fill={INK} opacity="0.5">buy and hold</text>
            </motion.g>
        </motion.g>
    );
};

const CodeLine = ({ p, i, text, tone }: { p: MotionValue<number>; i: number; text: string; tone: string }) => {
    const start = 0.73 + i * 0.05;
    const typed = useTransform(p, [start, start + 0.045], [0, 1]);
    const width = useTransform(typed, v => v * 640);
    const y = 300 + i * 46;
    return (
        <g>
            <defs><clipPath id={`code-${i}`}><motion.rect x="190" y={y - 26} height="36" style={{ width }} /></clipPath></defs>
            <text x="190" y={y} fontSize="21" fontFamily="Martian Mono, monospace" fill={tone === 'ok' ? '#1F8A4C' : INK} clipPath={`url(#code-${i})`}>{text}</text>
        </g>
    );
};

const Terminal = ({ p }: { p: MotionValue<number> }) => {
    const show = useTransform(p, [0.68, 0.73], [0, 1]);
    const lift = useTransform(p, [0.68, 0.74], [40, 0]);
    const cursor = useTransform(p, [0.9, 0.92], [0, 1]);
    return (
        <motion.g style={{ opacity: show, y: lift }}>
            <rect x="150" y="190" width="700" height="330" rx="16" fill="#FFFFFF" stroke={INK} strokeOpacity="0.18" />
            <path d="M150 238 H850" stroke={INK} strokeOpacity="0.12" />
            {[0, 1, 2].map(i => <circle key={i} cx={178 + i * 22} cy="214" r="6" fill={INK} opacity={0.18} />)}
            <text x="500" y="219" textAnchor="middle" fontSize="13" fontFamily="Martian Mono, monospace" fill={INK} opacity="0.45">zion-cloud · production</text>
            {CODE.map((c, i) => <CodeLine key={i} p={p} i={i} text={c.text} tone={c.tone} />)}
            <motion.rect x="216" y={300 + 3 * 46 - 20} width="12" height="24" fill="#2457F5" style={{ opacity: cursor }} />
        </motion.g>
    );
};

export const HeroScene = ({ p, className = '' }: { p: MotionValue<number>; className?: string }) => (
    <svg viewBox="0 0 1060 700" preserveAspectRatio="xMidYMid meet" className={`text-ink overflow-visible ${className}`} aria-hidden>
        <Pitch p={p} />
        <Court p={p} />
        <Chart p={p} />
        <Terminal p={p} />
    </svg>
);
