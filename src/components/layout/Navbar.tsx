import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { buttonVariants } from '../ui/Button';
import { EASE } from '../ui/motion';
import { SocialLinks } from '../ui/SocialLinks';
import { setScrollLocked } from '../motion/smoothScroll';

const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Writing', path: '/newsletter' },
    { name: 'Media', path: '/media' },
    { name: 'Publications', path: '/publications' },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const location = useLocation();
    // Close the mobile menu whenever the route changes (link tap, back button).
    const [lastPath, setLastPath] = useState(location.pathname);
    if (lastPath !== location.pathname) {
        setLastPath(location.pathname);
        setIsOpen(false);
    }
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

    useEffect(() => {
        // Out of the way while you scroll down through the story, back as soon as you scroll up.
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 12);
            if (Math.abs(y - last) > 6) {
                const hide = y > last && y > 120;
                setHidden(hide);
                document.documentElement.classList.toggle('nav-hidden', hide);
                last = y;
            }
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        setScrollLocked(isOpen);
    }, [isOpen]);

    return (
        <>
            <motion.div aria-hidden className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[60]" style={{ scaleX: progress }} />
            <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out ${hidden && !isOpen ? '-translate-y-full' : 'translate-y-0'} ${isOpen ? 'bg-paper border-b border-transparent' : scrolled ? 'bg-paper/80 backdrop-blur-md border-b border-line' : 'border-b border-transparent'}`}>
                <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-3 group relative z-[55]" aria-label="Nevin Selby, home">
                        <img src="nevin.jpg" alt="" className="w-9 h-9 rounded-full object-cover ring-1 ring-line transition-transform duration-500 ease-out group-hover:rotate-[-8deg] group-hover:scale-105" />
                        <span className="font-medium tracking-tight text-ink">Nevin Selby</span>
                    </Link>

                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map(link => (
                            <NavLink key={link.path} to={link.path} className="relative px-3.5 py-2 text-[15px] text-ink-2 hover:text-ink transition-colors">
                                {({ isActive }) => (
                                    <>
                                        {link.name}
                                        {isActive && <motion.span layoutId="nav-underline" className="absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-ink" transition={{ duration: 0.5, ease: EASE }} />}
                                    </>
                                )}
                            </NavLink>
                        ))}
                        <Link to="/contact" className={buttonVariants({ variant: 'ink', size: 'sm', className: 'ml-4' })}>Contact</Link>
                    </div>

                    <button
                        className="lg:hidden relative z-[55] -mr-2 p-2 text-ink"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(o => !o)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 z-40 bg-paper lg:hidden flex flex-col pt-24 pb-10 px-6 overflow-y-auto"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
                    >
                        <motion.ul initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }} className="flex-1">
                            {[{ name: 'Home', path: '/' }, ...navLinks, { name: 'Contact', path: '/contact' }].map((link, i) => (
                                <motion.li key={link.path} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
                                    <Link to={link.path} onClick={() => setIsOpen(false)} className="flex items-baseline gap-4 py-3 border-b border-line">
                                        <span className="label w-6">{String(i).padStart(2, '0')}</span>
                                        <span className={`font-display text-4xl ${location.pathname === link.path ? 'text-primary' : 'text-ink'}`}>{link.name}</span>
                                    </Link>
                                </motion.li>
                            ))}
                        </motion.ul>
                        <div className="pt-8 flex items-center justify-between">
                            <SocialLinks />
                            <a href="https://iterai.beehiiv.com/" target="_blank" rel="noreferrer" className="label flex items-center gap-1">IterAI <ArrowUpRight className="w-3 h-3" /></a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
