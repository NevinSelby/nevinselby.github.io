import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, type MotionValue } from 'framer-motion';

/** 0 when the element's top touches the bottom of the screen, 1 once it reaches `end`. */
export const useEnter = (end = '75%') => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', `start ${end}`] as never });
    return { ref, progress: scrollYProgress };
};

/** True on screens wide enough for pinned, sideways-scrolling sections. */
export const useMediaQuery = (query: string) => {
    const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
    useEffect(() => {
        const mq = window.matchMedia(query);
        const on = () => setMatches(mq.matches);
        mq.addEventListener('change', on);
        return () => mq.removeEventListener('change', on);
    }, [query]);
    return matches;
};

/** Maps a 0–1 progress window to opacity and lift, for lines that appear in sequence. */
export const useStep = (progress: MotionValue<number>, from: number, to: number, lift = 32) => ({
    opacity: useTransform(progress, [from, to], [0, 1]),
    y: useTransform(progress, [from, to], [lift, 0]),
});

