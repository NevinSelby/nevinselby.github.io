import Lenis from 'lenis';

/*
 * Lenis gives wheel and trackpad scrolling a soft, eased glide. Touch keeps native
 * scrolling, and visitors who ask for reduced motion get the browser's own scroll.
 */
let lenis: Lenis | null = null;

export function startSmoothScroll() {
    if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    const raf = (time: number) => { lenis?.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
}

export function scrollToTop() {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
}

/** Pauses smooth scrolling while an overlay (mobile menu) owns the page. */
export function setScrollLocked(locked: boolean) {
    if (!lenis) return;
    if (locked) lenis.stop();
    else lenis.start();
}
