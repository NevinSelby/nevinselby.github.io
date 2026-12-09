import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { SEO } from '@/components/layout/SEO';
import { EASE } from '@/components/ui/motion';

/** A full-time score card, Plus100 style, for a link that lost. */
const Scoreboard = () => (
    <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
        className="w-full max-w-md border border-line bg-white/70 rounded-lg"
    >
        <div className="flex items-center justify-between px-5 py-3 border-b border-line">
            <span className="label">Page lookup · 404 League</span>
            <span className="label !text-ink">FT</span>
        </div>
        {[['Your link', 0], ['This website', 1]].map(([team, goals], i) => (
            <div key={team} className="flex items-center justify-between px-5 py-4 border-b border-line last:border-b-0">
                <span className="text-lg text-ink">{team}</span>
                <motion.span
                    className="text-4xl font-semibold tabular-nums text-ink"
                    initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.6 + i * 0.25 }}
                >
                    {goals}
                </motion.span>
            </div>
        ))}
        <p className="px-5 py-3 text-sm text-muted border-t border-line">Model's pre-match odds: this page existing, 0%.</p>
    </motion.div>
);

const NotFound = () => (
    <>
        <SEO title="Page not found" description="This page doesn't exist." path="#/404" />
        <section className="pt-32 md:pt-40 pb-16">
            <Container className="grid lg:grid-cols-12 gap-12 items-end">
                <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
                    <p className="label mb-6">404</p>
                    <h1 className="font-display text-5xl md:text-8xl leading-[0.95] tracking-tight text-ink">This page went 0 for 1.</h1>
                    <p className="mt-6 text-lg md:text-xl text-muted max-w-xl leading-relaxed">
                        Unlike the Aug 30 picks reel, which went 3 for 3. The link you followed doesn't go anywhere.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link to="/" className={buttonVariants({})}><ArrowLeft className="w-4 h-4" /> Back home</Link>
                        <a href="https://plus100.onrender.com" target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'secondary' })}>
                            Picks that actually land <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
                <div className="lg:col-span-5"><Scoreboard /></div>
            </Container>
        </section>
    </>
);

export default NotFound;
