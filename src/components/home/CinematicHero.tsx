import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, ChessKnight, PenLine, TrendingUp, Trophy } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { data } from '@/content/data';
import { buttonVariants } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { EASE, fadeUp, stagger } from '@/components/ui/motion';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { ArrowSwap } from '@/components/motion/Reveal';
import { Squiggle } from '@/components/motion/Doodles';
import { HeroScene } from './HeroScene';
import { CoverDoodles } from './CoverDoodles';

const { profile } = data;
// Newest AI post rather than newest overall: the F-1 guides aren't what he wants to lead with.
const latestPost = data.articles?.find(a => a.tags.includes('AI')) ?? data.articles?.[0];
const plus100 = data.projects.find(p => p.slug === 'plus100');
const zion = data.experience[0];
const credentials = [
    data.certifications?.length ? `${data.certifications.length}× Google Cloud certified` : '',
    data.newsletterPostCount ? `${data.newsletterPostCount} IterAI posts` : '',
    `${new Set(data.publications.map(p => p.title.toLowerCase())).size} research papers`,
].filter(Boolean).join(' · ');

/** What he's working on, pulled from the site's own data so it stays current. */
const NOW = [
    { Icon: Trophy, kicker: 'Plus100', title: 'Football and basketball picks', meta: plus100?.proofPoint, href: 'https://plus100.onrender.com' },
    { Icon: TrendingUp, kicker: 'Markets', title: '150+ strategies tested, 2 held up', meta: 'Thread on X', href: profile.marketThread },
    { Icon: ChessKnight, kicker: 'Chess', title: 'Challenge me on chess.com', meta: "I'm NenPassant", href: profile.social.chess },
    { Icon: PenLine, kicker: 'IterAI', title: latestPost?.title ?? 'The IterAI newsletter', meta: latestPost?.date, href: latestPost?.link ?? profile.social.newsletter },
    { Icon: Briefcase, kicker: 'Zion Cloud', title: `${zion.role}, since ${zion.period.split(/\s[-–]\s/)[0]}`, meta: 'Vertex AI · Gemini · RAG', to: `/experience/${zion.slug}` },
];

/** Letters that hop when the pointer passes over them. */
const Bouncy = ({ text }: { text: string }) => (
    <span aria-hidden>
        {[...text].map((ch, i) => (
            <motion.span key={i} className="inline-block" whileHover={{ y: '-0.14em', rotate: i % 2 ? 6 : -6 }}
                transition={{ type: 'spring', stiffness: 500, damping: 12 }}>
                {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
        ))}
    </span>
);

const RightNow = () => (
    <motion.div className="hidden [@media(min-height:740px)]:block md:block lg:col-span-5" initial="hidden" animate="show" variants={stagger(0.09)}>
        <motion.p variants={fadeUp} className="label mb-3">Right now</motion.p>
        <ul className="border-t border-line">
            {NOW.map(({ Icon, kicker, title, meta, href, to }, i) => {
                const body = (
                    <>
                        <span className="w-10 h-10 rounded-full border border-line bg-white/70 flex items-center justify-center text-ink shrink-0 transition-colors group-hover:bg-ink group-hover:text-paper group-hover:border-ink">
                            <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="label block">{kicker}</span>
                            <span className="block mt-0.5 text-ink font-medium leading-snug line-clamp-1 group-hover:text-primary transition-colors">{title}</span>
                            {meta && <span className="block text-sm text-muted">{meta}</span>}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-muted shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </>
                );
                const cls = 'group flex items-center gap-4 py-3 md:py-4';
                return (
                    <motion.li key={kicker} variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE, delay: 0.5 } } }} className={`border-b border-line ${i >= 3 ? 'hidden md:block' : ''}`}>
                        {to ? <Link to={to} className={cls}>{body}</Link> : <a href={href} target="_blank" rel="noreferrer" className={cls}>{body}</a>}
                    </motion.li>
                );
            })}
        </ul>
    </motion.div>
);

/*
 * The opening sequence. The section is several screens tall and its content is pinned,
 * so scrolling scrubs through it like a short film. HeroScene draws the pictures; this
 * file handles the words, which change with each act.
 */

/** Visible between `from` and `to` (as scroll progress), sliding in and out. */
const useCaption = (p: MotionValue<number>, from: number, to: number, last = false) => {
    const fade = 0.04;
    const stops = last ? [from, from + fade] : [from, from + fade, to - fade, to];
    const opacity = useTransform(p, stops, last ? [0, 1] : [0, 1, 1, 0]);
    const y = useTransform(p, stops, last ? [40, 0] : [40, 0, 0, -40]);
    return { opacity, y };
};

const Act = ({ p, from, to, index, title, body, last, children }: {
    p: MotionValue<number>; from: number; to: number; index: string; title: React.ReactNode; body: string; last?: boolean; children?: React.ReactNode;
}) => {
    const style = useCaption(p, from, to, last);
    const pointerEvents = useTransform(p, v => (v >= from && (last || v <= to) ? 'auto' : 'none'));
    return (
        <motion.div style={{ ...style, pointerEvents }} className="absolute inset-x-0 top-0">
            <p className="label mb-4 !text-primary">{index}</p>
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] tracking-tight text-ink">{title}</h2>
            <p className="mt-4 text-lg md:text-xl text-ink-2 leading-relaxed max-w-md">{body}</p>
            {children}
        </motion.div>
    );
};

const PinnedHero = () => {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
    const introOpacity = useTransform(p, [0, 0.04, 0.1], [1, 1, 0]);
    const introY = useTransform(p, [0, 0.1], [0, -60]);
    const sceneOpacity = useTransform(p, [0.1, 0.15], [0, 1]);
    const introClicks = useTransform(p, v => (v < 0.08 ? 'auto' : 'none'));
    const doodlesOut = useTransform(p, [0, 0.09], [0, 1]);
    const cue = useTransform(p, [0, 0.05], [1, 0]);

    return (
        <section ref={ref} className="relative h-[460vh]">
            <div className="sticky top-0 h-[100svh] overflow-hidden">
                <Container className="relative h-full grid lg:grid-cols-12 gap-4 lg:gap-10 pt-20 pb-8 lg:py-0 grid-rows-[auto_1fr] lg:grid-rows-1 lg:items-center">
                    {/* Words: the intro, then one caption per act, stacked in the same spot. */}
                    <div className="relative lg:col-span-5 h-[46svh] lg:h-[62vh] order-2 lg:order-1">
                        <Act p={p} from={0.16} to={0.4} index="01 · Predict" title="I predict sports."
                            body="Plus100 gives calibrated odds for football and basketball games, with more sports on the way, and checks them against the bookmakers." />
                        <Act p={p} from={0.42} to={0.68} index="02 · Backtest" title={<>I try to beat the <span className="italic">stock market.</span></>}
                            body="150+ trading strategies, tested after costs. Two held up. Stock picking didn't." />
                        <Act p={p} from={0.7} to={1} last index="03 · Build" title="And I build AI infrastructure at Zion Cloud."
                            body="Vertex AI pipelines, Gemini tools and RAG agents that clients run in production.">
                            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                                <Link to="/projects" className={buttonVariants({ size: 'lg' })}>See my work <ArrowSwap inButton /></Link>
                                <a href={profile.resume} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 font-medium text-ink">
                                    <span className="link-underline">Resume</span> <ArrowSwap diagonal />
                                </a>
                            </div>
                        </Act>
                    </div>

                    <motion.div style={{ opacity: sceneOpacity }} className="lg:col-span-7 order-1 lg:order-2 h-[34svh] lg:h-[72vh] flex items-center">
                        <HeroScene p={p} className="w-full h-full" />
                    </motion.div>
                </Container>

                {/* The cover: name on the left, what he's up to right now on the right. Fades as the scene takes over. */}
                <CoverDoodles exit={doodlesOut} />
                <motion.div style={{ opacity: introOpacity, y: introY, pointerEvents: introClicks }} className="absolute inset-0 flex items-center pt-16">
                    <Container className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        <motion.div className="lg:col-span-7" initial="hidden" animate="show" variants={stagger(0.1)}>
                            <motion.p variants={fadeUp} className="label mb-6">AI Engineer · {profile.location}</motion.p>
                            <h1 aria-label={profile.name} className="font-display text-[clamp(3.2rem,7.6vw,7.4rem)] leading-[0.95] tracking-[-0.025em] text-ink">
                                {['Nevin John', 'Selby'].map((line, i) => (
                                    <span key={line} className="block overflow-hidden pt-[0.18em] -mt-[0.18em] pb-[0.08em]">
                                        <motion.span className="block" variants={{ hidden: { y: '130%' }, show: { y: '0%', transition: { duration: 1.1, ease: EASE, delay: 0.1 + i * 0.12 } } }}><Bouncy text={line} /></motion.span>
                                    </span>
                                ))}
                            </h1>
                            <motion.p variants={fadeUp} className="mt-6 text-xl md:text-2xl text-ink-2 leading-snug">
                                I build apps for problems that <Squiggle delay={1.2}>annoy me</Squiggle>.
                            </motion.p>
                            <motion.p variants={fadeUp} className="mt-5 label !text-ink-2">{credentials}</motion.p>
                            <motion.div variants={fadeUp} className="mt-6 md:mt-8"><SocialLinks iconClassName="w-5 h-5" /></motion.div>
                        </motion.div>
                        <RightNow />
                    </Container>
                </motion.div>

                {/* How far through the sequence you are. */}
                <div className="absolute bottom-0 inset-x-0 h-px bg-line"><motion.div className="h-full bg-ink origin-left" style={{ scaleX: p }} /></div>
                <motion.div style={{ opacity: cue }} className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-muted">
                    <span className="label">Scroll</span>
                    <span className="block w-px h-10 bg-gradient-to-b from-ink/40 to-transparent" />
                </motion.div>
            </div>
        </section>
    );
};

/** No pinning or scrubbing for visitors who asked their device for less motion. */
const StaticHero = () => (
    <section className="pt-28 md:pt-36 pb-16">
        <Container className="max-w-4xl">
            <p className="label mb-6">AI Engineer · {profile.location}</p>
            <h1 className="font-display text-[clamp(3.2rem,7.4vw,6.4rem)] leading-[0.95] tracking-[-0.025em] text-ink">Nevin John<br />Selby</h1>
            <p className="mt-8 text-xl text-ink-2 leading-relaxed max-w-xl">
                I build apps for problems that annoy me. I predict sports on Plus100, try to beat the stock market, and build AI infrastructure at Zion Cloud.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link to="/projects" className={buttonVariants({ size: 'lg' })}>See my work <ArrowSwap inButton /></Link>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 font-medium text-ink"><span className="link-underline">Resume</span> <ArrowSwap diagonal /></a>
                <SocialLinks iconClassName="w-5 h-5" />
            </div>
        </Container>
    </section>
);

export const CinematicHero = () => (useReducedMotion() ? <StaticHero /> : <PinnedHero />);
