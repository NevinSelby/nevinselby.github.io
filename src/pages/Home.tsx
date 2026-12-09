import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { buttonVariants, cn } from '@/components/ui/Button';
import { Container, Reveal, SectionHeader } from '@/components/ui/Section';
import { EASE } from '@/components/ui/motion';
import { ArrowSwap } from '@/components/motion/Reveal';
import { useMediaQuery } from '@/components/motion/hooks';
import { PaperPlane } from '@/components/motion/Doodles';
import { CinematicHero } from '@/components/home/CinematicHero';
import { ProjectsReel } from '@/components/home/ProjectsReel';

const { profile, experience, education } = data;
const articles = data.articles || [];
const videos = data.videos || [];
const certifications = data.certifications || [];
const papers = [...new Map(data.publications.map(p => [p.title.toLowerCase(), p])).values()];

const writing = articles.slice(0, 5);

/* ---------------------------------- Hero ---------------------------------- */

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-ink underline decoration-ink/25 underline-offset-[5px] hover:decoration-primary hover:text-primary transition-colors">{children}</a>
);

/* ------------------------------- Experience ------------------------------- */

const ExperienceSection = () => {
    const [open, setOpen] = useState(0);
    return (
        <section className="py-20 md:py-24">
            <Container>
                <SectionHeader title="Where I've worked" action={{ label: 'Full timeline', to: '/experience' }} />
                <div className="grid lg:grid-cols-[1fr_320px] gap-12">
                    <ul className="border-t border-line">
                        {experience.map((role, i) => (
                            <Reveal as="li" key={role.slug} delay={i * 0.06} className="border-b border-line">
                                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
                                    className="w-full grid grid-cols-[1fr_auto] sm:grid-cols-[140px_1fr_auto] gap-x-6 gap-y-1 items-baseline py-6 text-left group">
                                    <span className="label sm:pt-1 col-span-2 sm:col-span-1">{role.period}</span>
                                    <span>
                                        <span className="block font-display text-2xl md:text-3xl text-ink group-hover:text-primary transition-colors">{role.role}</span>
                                        <span className="block text-muted mt-0.5">{role.company}</span>
                                    </span>
                                    <ChevronDown className={cn('w-5 h-5 text-muted transition-transform duration-300', open === i && 'rotate-180')} />
                                </button>
                                <AnimatePresence initial={false}>
                                    {open === i && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                                            <div className="sm:pl-[164px] pb-7">
                                                <ul className="space-y-2">
                                                    {role.description.slice(0, 3).map(h => (
                                                        <li key={h} className="flex gap-3 text-ink-2 leading-relaxed"><span className="mt-[0.7rem] w-1 h-1 rounded-full bg-ink/40 shrink-0" />{h}</li>
                                                    ))}
                                                </ul>
                                                <Link to={`/experience/${role.slug}`} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink"><span className="link-underline">More about this role</span><ArrowSwap className="w-3.5 h-3.5" /></Link>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </Reveal>
                        ))}
                    </ul>

                    <Reveal delay={0.1} className="space-y-10 text-[15px]">
                        {certifications.length > 0 && (
                            <div>
                                <p className="label mb-3">Google Cloud certifications</p>
                                <ul className="border-t border-line">
                                    {certifications.map(c => <li key={c.name} className="py-2.5 border-b border-line text-ink">{c.name.replace(/^Google Cloud (Certified )?/, '')}</li>)}
                                </ul>
                            </div>
                        )}
                        <div>
                            <p className="label mb-3">Education</p>
                            <ul className="border-t border-line">
                                {education.map(ed => (
                                    <li key={ed.school} className="py-2.5 border-b border-line">
                                        <p className="text-ink">{ed.degree}</p>
                                        <p className="text-muted">{ed.school.replace('University of Wisconsin - Madison', 'UW–Madison')}, {ed.period.slice(-4)}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
};

/* -------------------------------- Writing --------------------------------- */

const Writing = () => (
    <section className="py-20 md:py-24 bg-paper-2/60 border-y border-line">
        <Container className="grid lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                    <p className="label">My newsletter</p>
                    <h2 className="mt-5 font-display text-7xl md:text-8xl text-ink leading-none">IterAI</h2>
                    <p className="mt-5 text-lg text-ink-2 leading-relaxed">{profile.newsletterTagline}. {data.newsletterPostCount || articles.length} posts so far, mostly on AI and cloud, some on money.</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href={profile.social.newsletter} target="_blank" rel="noopener noreferrer" className={buttonVariants({})}>Subscribe <ArrowSwap diagonal inButton /></a>
                        <Link to="/newsletter" className={buttonVariants({ variant: 'secondary' })}>Browse all</Link>
                    </div>
                </div>
            </Reveal>

            <ul className="lg:col-span-8 border-t border-line">
                {writing.map((a, i) => (
                    <Reveal as="li" key={a.link} delay={i * 0.05} className="border-b border-line">
                        <a href={a.link} target="_blank" rel="noreferrer" className="group grid sm:grid-cols-[110px_1fr_auto] gap-x-6 gap-y-2 py-6 items-baseline">
                            <time className="label">{a.date}</time>
                            <span>
                                <span className="block text-xl md:text-2xl font-medium tracking-tight leading-snug text-ink group-hover:text-primary transition-colors">{a.title}</span>
                                <span className="block mt-2 text-muted leading-relaxed line-clamp-2">{a.summary}</span>
                            </span>
                            <span className="hidden sm:flex items-center gap-3">
                                {a.tags.slice(0, 1).map(t => <span key={t} className="label">{t}</span>)}
                                <ArrowSwap diagonal className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
                            </span>
                        </a>
                    </Reveal>
                ))}
            </ul>
        </Container>
    </section>
);

/* ---------------------------- Off the clock ------------------------------- */

const VideoCard = ({ v, lift }: { v: (typeof videos)[number]; lift?: ReturnType<typeof useTransform<number, number>> }) => (
    <motion.a href={v.link} target="_blank" rel="noreferrer" style={lift ? { y: lift } : undefined} className="group snap-start shrink-0 w-[280px] md:w-[360px]">
        <div className="relative aspect-video rounded-xl overflow-hidden border border-line bg-paper-2">
            <img src={v.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-paper/90 backdrop-blur flex items-center justify-center text-ink scale-90 group-hover:scale-100 transition-transform duration-300"><Play className="w-5 h-5 fill-current ml-0.5" /></span>
            </span>
        </div>
        <p className="mt-3 font-medium text-ink line-clamp-2 group-hover:text-primary transition-colors">{v.title}</p>
        <p className="label mt-1">{v.date}</p>
    </motion.a>
);

/** On wide screens the thumbnails glide sideways as you scroll past, alternating heights for depth. */
const VideoStrip = () => {
    const wide = useMediaQuery('(min-width: 1024px)');
    const reduce = useReducedMotion();
    const box = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const [distance, setDistance] = useState(0);
    useLayoutEffect(() => {
        const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, []);
    const { scrollYProgress: p } = useScroll({ target: box, offset: ['start end', 'end start'] });
    const x = useTransform(p, [0.1, 0.9], [0, -distance]);
    const up = useTransform(p, [0, 1], [40, -40]);
    const down = useTransform(p, [0, 1], [-20, 30]);
    const list = videos.slice(0, 6);
    const pad = 'px-5 sm:px-8 xl:px-[calc((100vw_-_72rem)/2_+_2rem)]';

    if (!wide || reduce) {
        return <div className={`flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 ${pad}`}>{list.map(v => <VideoCard key={v.link} v={v} />)}</div>;
    }
    return (
        <div ref={box} className="py-10">
            <motion.div ref={track} style={{ x }} className={`flex gap-6 w-max will-change-transform ${pad}`}>
                {list.map((v, i) => <VideoCard key={v.link} v={v} lift={i % 2 ? down : up} />)}
            </motion.div>
        </div>
    );
};

const OffTheClock = () => (
    <section className="py-20 md:py-24 overflow-hidden">
        <Container>
            <div className="relative">
            <PaperPlane className="hidden md:block absolute right-40 -top-2 w-56 h-20 text-ink/50 [--plane-fill:#FAF8F4]" />
            <SectionHeader title="Off the clock" action={{ label: 'All media', to: '/media' }}
                intro={<>Travel vlogs on <A href={profile.social.youtube}>YouTube</A>, sports picks on <A href={profile.social.instagram}>Instagram</A>, the occasional thread on <A href={profile.social.x}>X</A>, and chess on <A href={profile.social.chess!}>chess.com</A>. Challenge me: I'm NenPassant.</>} />
            </div>
        </Container>

        {videos.length > 0 && <VideoStrip />}
    </section>
);

/* -------------------------------- Research -------------------------------- */

const Research = () => (
    <section className="pb-8 md:pb-12">
        <Container>
            <SectionHeader title="Research" intro="Papers on forecasting stock prices and trading with reinforcement learning." action={{ label: 'All publications', to: '/publications' }} />
            <ul className="border-t border-line">
                {papers.map(p => (
                    <Reveal as="li" key={p.title} className="border-b border-line">
                        <a href={p.link} target="_blank" rel="noreferrer" className="group flex items-baseline gap-6 py-5">
                            <span className="flex-1">
                                <span className="block text-lg md:text-xl text-ink group-hover:text-primary transition-colors leading-snug">{p.title}</span>
                                <span className="block text-sm text-muted mt-1">{p.summary}</span>
                            </span>
                            <ArrowSwap diagonal className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                        </a>
                    </Reveal>
                ))}
            </ul>

        </Container>
    </section>
);

const Home = () => (
    <>
        <SEO
            title="AI Engineer in Chicago"
            description="Nevin John Selby is an AI Engineer in Chicago who builds apps for problems that annoy him: ML infrastructure, Plus100 sports predictions, testing 150+ trading strategies against the stock market, and the IterAI newsletter."
        />
        <CinematicHero />
        <ProjectsReel />
        <ExperienceSection />
        <Writing />
        <OffTheClock />
        <Research />
    </>
);

export default Home;
