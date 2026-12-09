import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Search, Star, X } from 'lucide-react';
import { data } from '@/content/data';
import { CATEGORIES } from '@/content/categories';
import { curatedRepos as repos } from '@/content/repos';
import { SEO } from '@/components/layout/SEO';
import { Container, PageHeader } from '@/components/ui/Section';
import { EASE } from '@/components/ui/motion';
import { ProjectCard } from '@/components/ProjectCard';
import { ArrowSwap } from '@/components/motion/Reveal';
import { cn } from '@/components/ui/Button';

const featured = data.projects;

const matches = (text: string, q: string) => text.toLowerCase().includes(q.toLowerCase());

const Projects = () => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    // Only offer filters that actually match something, with live counts.
    const chips = useMemo(() => {
        const count = (c: string) =>
            featured.filter(p => p.categories?.includes(c)).length + repos.filter(r => r.categories.includes(c)).length;
        return [{ name: 'All', n: featured.length + repos.length }, ...CATEGORIES.map(c => ({ name: c, n: count(c) })).filter(c => c.n > 0)];
    }, []);

    const shownFeatured = featured.filter(p =>
        (filter === 'All' || p.categories?.includes(filter)) &&
        (!search || matches(`${p.title} ${p.subtitle} ${p.description} ${p.techStack.join(' ')}`, search)));
    const shownRepos = repos.filter(r =>
        (filter === 'All' || r.categories.includes(filter)) &&
        (!search || matches(`${r.title} ${r.name} ${r.description} ${r.language}`, search)));

    return (
        <>
            <SEO title="Projects" description="Apps Nevin Selby built: Plus100 sports predictions, a 150-strategy stock market backtest, AutoML-ify, an MLOps weather service, and open-source work on GitHub." path="#/projects" />
            <PageHeader label="Projects" title="Projects"
                intro="Sports predictions, stock market backtests, ML pipelines, and smaller experiments from GitHub." />

            <Container>
                <div className="sticky under-nav z-30 -mx-5 px-5 sm:-mx-8 sm:px-8 py-4 bg-paper/85 backdrop-blur-md border-y border-line flex flex-col md:flex-row gap-4 md:items-center">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar flex-1 md:flex-wrap md:overflow-visible" role="tablist" aria-label="Filter projects">
                        {chips.map(c => (
                            <button key={c.name} role="tab" aria-selected={filter === c.name} onClick={() => setFilter(c.name)}
                                className={cn('relative shrink-0 rounded-full px-4 h-9 text-sm font-medium transition-colors',
                                    filter === c.name ? 'text-paper' : 'text-ink-2 hover:text-ink border border-line bg-white/60')}>
                                {filter === c.name && <motion.span layoutId="chip-bg" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.4, ease: EASE }} />}
                                <span className="relative">{c.name} <span className={cn('ml-1 tabular-nums', filter === c.name ? 'text-paper/60' : 'text-muted')}>{c.n}</span></span>
                            </button>
                        ))}
                    </div>
                    <label className="relative md:w-64 shrink-0">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects"
                            className="w-full h-9 rounded-full border border-line bg-white/70 pl-10 pr-9 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-ink/40" />
                        {search && <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"><X className="w-4 h-4" /></button>}
                    </label>
                </div>

                <section className="pt-12">
                    <h2 className="label mb-8">Featured · {shownFeatured.length}</h2>
                    <motion.div layout className="grid md:grid-cols-2 gap-x-10 gap-y-14">
                        <AnimatePresence mode="popLayout">
                            {shownFeatured.map(p => (
                                <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35, ease: EASE }}>
                                    <ProjectCard project={p} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                    {shownFeatured.length === 0 && <p className="text-muted">No featured project matches. The GitHub list below may have one.</p>}
                </section>

                <section className="pt-20 md:pt-28">
                    <div className="flex items-baseline justify-between gap-4 mb-6">
                        <h2 className="label">More on GitHub · {shownRepos.length}</h2>
                        <a href={data.profile.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink"><Github className="w-4 h-4" /><span className="link-underline">github.com/nevinselby</span></a>
                    </div>
                    <motion.ul layout className="border-t border-line">
                        <AnimatePresence initial={false}>
                            {shownRepos.map(r => (
                                <motion.li key={r.html_url} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="border-b border-line">
                                    {/* The title link stretches over the whole row; the live-demo link sits above it. */}
                                    <div className="group relative grid grid-cols-[1fr_auto] md:grid-cols-[1.2fr_1.6fr_auto] gap-x-6 gap-y-1 py-5 items-baseline">
                                        <a href={r.html_url} target="_blank" rel="noreferrer" className="row-start-1 col-start-1 font-medium text-ink group-hover:text-primary transition-colors after:absolute after:inset-0">{r.title}</a>
                                        <span className="row-start-1 col-start-2 md:col-start-3 justify-self-end"><ArrowSwap diagonal className="w-4 h-4 text-muted group-hover:text-primary transition-colors" /></span>
                                        {r.description && <span className="col-span-2 md:col-span-1 md:row-start-1 md:col-start-2 text-sm text-muted line-clamp-2">{r.description}</span>}
                                        <span className="col-span-2 md:col-span-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                                            {r.language && <span className="label">{r.language}</span>}
                                            {r.categories.filter(c => c !== 'Python' && c !== 'Web').map(c => <span key={c} className="label !text-primary">{c}</span>)}
                                            {r.stargazers_count > 0 && <span className="label flex items-center gap-1"><Star className="w-3 h-3" />{r.stargazers_count}</span>}
                                            <span className="label">Updated {r.updated_at}</span>
                                            {r.live && (
                                                <a href={r.live} target="_blank" rel="noreferrer" className="relative z-10 label !text-ink inline-flex items-center gap-1 hover:!text-primary">
                                                    Live demo <ArrowUpRight className="w-3 h-3" />
                                                </a>
                                            )}
                                        </span>
                                    </div>
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </motion.ul>
                    {shownRepos.length === 0 && <p className="py-10 text-muted">Nothing here for this filter.</p>}
                </section>
            </Container>
        </>
    );
};

export default Projects;
