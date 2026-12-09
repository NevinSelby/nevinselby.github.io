import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { buttonVariants, cn } from '@/components/ui/Button';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';
import { EASE } from '@/components/ui/motion';

const posts = data.articles || [];
const total = data.newsletterPostCount || posts.length;
const featured = posts[0];

const Newsletter = () => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    const tags = useMemo(() => ['All', ...new Set(posts.flatMap(p => p.tags))], []);
    const shown = posts.filter(p => p !== featured).filter(p =>
        (filter === 'All' || p.tags.includes(filter)) &&
        (!search || `${p.title} ${p.summary}`.toLowerCase().includes(search.toLowerCase())));

    return (
        <>
            <SEO title="IterAI Newsletter" description={`IterAI by Nevin Selby: ${data.profile.newsletterTagline}. Essays on AI, cloud and finance.`} path="#/newsletter" />
            <PageHeader label="Newsletter · Writing" title="IterAI"
                intro={`${data.profile.newsletterTagline}. ${total} posts so far, mostly on AI and cloud, some on money.`}>
                <div className="flex flex-wrap gap-3">
                    <a href={data.profile.social.newsletter} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: 'lg' })}>Subscribe free <ArrowUpRight className="w-4 h-4" /></a>
                </div>
            </PageHeader>

            <Container>
                {featured && (
                    <Reveal>
                        <a href={featured.link} target="_blank" rel="noreferrer" className="group block rounded-2xl bg-ink text-paper p-8 md:p-12 mb-16 relative overflow-hidden">
                            <p className="label !text-paper/50">Latest · {featured.date}</p>
                            <h2 className="mt-4 text-3xl md:text-5xl font-medium tracking-tight leading-tight max-w-3xl group-hover:text-white">{featured.title}</h2>
                            <p className="mt-4 text-paper/70 text-lg max-w-2xl">{featured.summary}</p>
                            <span className="mt-8 inline-flex items-center gap-2 font-medium">Read it <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                        </a>
                    </Reveal>
                )}

                <div className="flex flex-col md:flex-row gap-4 md:items-center mb-4">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar flex-1">
                        {tags.map(t => (
                            <button key={t} onClick={() => setFilter(t)}
                                className={cn('relative shrink-0 rounded-full px-4 h-9 text-sm font-medium transition-colors', filter === t ? 'text-paper' : 'text-ink-2 border border-line bg-white/60 hover:text-ink')}>
                                {filter === t && <motion.span layoutId="tag-bg" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.4, ease: EASE }} />}
                                <span className="relative">{t}</span>
                            </button>
                        ))}
                    </div>
                    <label className="relative md:w-64">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts"
                            className="w-full h-9 rounded-full border border-line bg-white/70 pl-10 pr-9 text-sm focus:outline-none focus:border-ink/40" />
                        {search && <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"><X className="w-4 h-4" /></button>}
                    </label>
                </div>

                <motion.ul layout className="border-t border-line">
                    <AnimatePresence initial={false}>
                        {shown.map(p => (
                            <motion.li key={p.link} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b border-line">
                                <a href={p.link} target="_blank" rel="noreferrer" className="group grid md:grid-cols-[130px_1fr_auto] gap-x-8 gap-y-2 py-7 items-baseline">
                                    <time className="label">{p.date}</time>
                                    <span>
                                        <span className="block text-xl md:text-2xl font-medium tracking-tight text-ink leading-snug group-hover:text-primary transition-colors">{p.title}</span>
                                        <span className="block mt-2 text-muted leading-relaxed max-w-2xl">{p.summary}</span>
                                    </span>
                                    <span className="flex items-center gap-3">
                                        {p.tags.map(t => <span key={t} className="label">{t}</span>)}
                                        <ArrowUpRight className="w-5 h-5 text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </span>
                                </a>
                            </motion.li>
                        ))}
                    </AnimatePresence>
                </motion.ul>
                {shown.length === 0 && <p className="py-12 text-muted">No posts match. Try another tag or search.</p>}

                <Reveal className="mt-16 text-center">
                    <p className="text-muted">Showing the latest {posts.length} of {total} essays.</p>
                    <a href={data.profile.social.newsletter} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'secondary', className: 'mt-4' })}>Read the full archive on Beehiiv <ArrowUpRight className="w-4 h-4" /></a>
                </Reveal>
            </Container>
        </>
    );
};

export default Newsletter;
