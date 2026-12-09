import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { buttonVariants, cn } from '@/components/ui/Button';
import { Container, Reveal, SectionHeader } from '@/components/ui/Section';
import { EASE, fadeUp, stagger } from '@/components/ui/motion';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { ProjectCard, ProjectImage } from '@/components/ProjectCard';

const { profile, experience, education, projects } = data;
const articles = data.articles || [];
const videos = data.videos || [];
const certifications = data.certifications || [];
const papers = [...new Map(data.publications.map(p => [p.title.toLowerCase(), p])).values()];
const plus100 = projects.find(p => p.slug === 'plus100');
const otherProjects = projects.filter(p => p.slug !== 'plus100');

const writing = articles.slice(0, 5);

/* ---------------------------------- Hero ---------------------------------- */

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-ink underline decoration-ink/25 underline-offset-[5px] hover:decoration-primary hover:text-primary transition-colors">{children}</a>
);

const Hero = () => (
    <section className="pt-28 md:pt-36 pb-16 md:pb-20">
        <Container className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <motion.div className="lg:col-span-7" initial="hidden" animate="show" variants={stagger(0.08)}>
                <motion.p variants={fadeUp} className="label mb-8">AI Engineer · {profile.location}</motion.p>
                <motion.h1 variants={fadeUp} className="font-display text-[clamp(3.6rem,10vw,8.5rem)] leading-[0.88] tracking-[-0.02em] text-ink">
                    Nevin John <br />Selby
                </motion.h1>
                <motion.div variants={fadeUp} className="mt-10 max-w-xl space-y-4 text-lg md:text-xl text-ink-2 leading-relaxed">
                    <p className="text-ink">I build apps for problems that annoy me.</p>
                    <p>
                        By day I'm an AI engineer at Zion Cloud Solutions, working on Vertex AI pipelines and Gemini tools.
                        The rest of the time I run <A href="https://plus100.onrender.com">Plus100</A>, a football prediction site,
                        test trading strategies to see if I can <Link to="/projects/beating-the-market" className="text-ink underline decoration-ink/25 underline-offset-[5px] hover:decoration-primary hover:text-primary transition-colors">beat the stock market</Link>,
                        and write <A href={profile.social.newsletter}>IterAI</A>.
                    </p>
                </motion.div>

                <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Link to="/projects" className={buttonVariants({ size: 'lg' })}>
                        See my work <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                    <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-ink font-medium">
                        <span className="link-underline">Resume</span> <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <SocialLinks iconClassName="w-5 h-5" />
                </motion.div>
            </motion.div>

            <motion.figure
                className="lg:col-span-5 mx-auto w-full max-w-[400px]"
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            >
                <img src="nevin.jpg" alt="Nevin John Selby" className="w-full aspect-[4/5] object-cover rounded-lg" fetchPriority="high" />
                <figcaption className="mt-4 border-t border-line pt-4 text-[15px] text-ink-2 leading-snug">
                    <span className="label block mb-1.5">Latest</span>
                    I tested 150+ trading strategies to see if I could beat the stock market. Two held up.{' '}
                    <a href={profile.marketThread} target="_blank" rel="noreferrer" className="text-ink font-medium link-underline whitespace-nowrap">Read the thread ↗</a>
                </figcaption>
            </motion.figure>
        </Container>
    </section>
);

/* --------------------------------- Work ----------------------------------- */

const Work = () => (
    <section className="py-20 md:py-24 bg-white/50 border-y border-line">
        <Container>
            <Reveal><SectionHeader title="Things I've built" action={{ label: 'All projects', to: '/projects' }} /></Reveal>

            {plus100 && (
                <Reveal className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20">
                    <a href={plus100.links.live} target="_blank" rel="noreferrer" className="lg:col-span-7 block">
                        <ProjectImage project={plus100} className="aspect-[16/10] rounded-xl border border-line shadow-[0_30px_60px_-30px_rgba(21,23,28,0.35)]" />
                    </a>
                    <div className="lg:col-span-5">
                        <p className="label">Football predictions</p>
                        <h3 className="mt-4 font-sans font-semibold tracking-tight text-6xl md:text-7xl text-ink leading-none">Plus100</h3>
                        <p className="mt-5 text-lg text-ink-2 leading-relaxed">{plus100.description}</p>
                        {plus100.proofPoint && <p className="mt-4 text-ink-2">{plus100.proofPoint}.</p>}
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a href={plus100.links.live} target="_blank" rel="noreferrer" className={buttonVariants({})}>Open Plus100 <ArrowUpRight className="w-4 h-4" /></a>
                            <a href={profile.social.instagram} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'secondary' })}>Picks on Instagram</a>
                        </div>
                    </div>
                </Reveal>
            )}

            <div className="grid md:grid-cols-2 gap-10 md:gap-12">
                {otherProjects.slice(0, 2).map((p, i) => (
                    <Reveal key={p.slug} delay={i * 0.1}><ProjectCard project={p} /></Reveal>
                ))}
            </div>
        </Container>
    </section>
);

/* ------------------------------- Experience ------------------------------- */

const ExperienceSection = () => {
    const [open, setOpen] = useState(0);
    return (
        <section className="py-20 md:py-24">
            <Container>
                <Reveal><SectionHeader title="Where I've worked" action={{ label: 'Full timeline', to: '/experience' }} /></Reveal>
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
                                                <Link to={`/experience/${role.slug}`} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink"><span className="link-underline">More about this role</span><ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" /></Link>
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
                        <a href={profile.social.newsletter} target="_blank" rel="noopener noreferrer" className={buttonVariants({})}>Subscribe <ArrowUpRight className="w-4 h-4" /></a>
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
                                <ArrowUpRight className="w-5 h-5 text-muted transition-all duration-300 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                        </a>
                    </Reveal>
                ))}
            </ul>
        </Container>
    </section>
);

/* ---------------------------- Off the clock ------------------------------- */

const OffTheClock = () => (
    <section className="py-20 md:py-24 overflow-hidden">
        <Container>
            <Reveal><SectionHeader title="Off the clock" action={{ label: 'All media', to: '/media' }}
                intro={<>Travel vlogs on <A href={profile.social.youtube}>YouTube</A>, football picks on <A href={profile.social.instagram}>Instagram</A>, and the occasional thread on <A href={profile.social.x}>X</A>.</>} /></Reveal>
        </Container>

        {videos.length > 0 && (
            <Reveal>
                <div className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 xl:px-[calc((100vw_-_72rem)/2_+_2rem)] pb-4">
                    {videos.slice(0, 6).map(v => (
                        <a key={v.link} href={v.link} target="_blank" rel="noreferrer" className="group snap-start shrink-0 w-[280px] md:w-[340px]">
                            <div className="relative aspect-video rounded-xl overflow-hidden border border-line bg-paper-2">
                                <img src={v.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                                <span className="absolute inset-0 flex items-center justify-center">
                                    <span className="w-12 h-12 rounded-full bg-paper/90 backdrop-blur flex items-center justify-center text-ink scale-90 group-hover:scale-100 transition-transform duration-300"><Play className="w-5 h-5 fill-current ml-0.5" /></span>
                                </span>
                            </div>
                            <p className="mt-3 font-medium text-ink line-clamp-2 group-hover:text-primary transition-colors">{v.title}</p>
                            <p className="label mt-1">{v.date}</p>
                        </a>
                    ))}
                </div>
            </Reveal>
        )}
    </section>
);

/* -------------------------------- Research -------------------------------- */

const Research = () => (
    <section className="pb-8 md:pb-12">
        <Container>
            <Reveal><SectionHeader title="Research" intro="Papers on forecasting stock prices and trading with reinforcement learning." action={{ label: 'All publications', to: '/publications' }} /></Reveal>
            <ul className="border-t border-line">
                {papers.map(p => (
                    <Reveal as="li" key={p.title} className="border-b border-line">
                        <a href={p.link} target="_blank" rel="noreferrer" className="group flex items-baseline gap-6 py-5">
                            <span className="flex-1">
                                <span className="block text-lg md:text-xl text-ink group-hover:text-primary transition-colors leading-snug">{p.title}</span>
                                <span className="block text-sm text-muted mt-1">{p.summary}</span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 text-muted group-hover:text-primary transition-colors" />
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
            description="Nevin John Selby is an AI Engineer in Chicago who builds apps for problems that annoy him: ML infrastructure, Plus100 football predictions, testing 150+ trading strategies against the stock market, and the IterAI newsletter."
        />
        <Hero />
        <Work />
        <ExperienceSection />
        <Writing />
        <OffTheClock />
        <Research />
    </>
);

export default Home;
