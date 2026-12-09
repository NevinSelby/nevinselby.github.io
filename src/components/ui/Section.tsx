import React from 'react';
import { motion } from 'framer-motion';
import { EASE, fadeUp, stagger } from './motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from './Button';

/** Fades its children up once they scroll into view. */
export const Reveal = ({ children, className, delay = 0, as = 'div' }: { children: React.ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'article' }) => {
    const Comp = motion[as];
    return (
        <Comp
            className={className}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay, ease: EASE }}
        >
            {children}
        </Comp>
    );
};

export const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>{children}</div>
);

interface SectionProps {
    id?: string;
    className?: string;
    children: React.ReactNode;
    delay?: number;
}

export const Section: React.FC<SectionProps> = ({ id, className = '', children, delay = 0 }) => (
    <section id={id} className={cn('relative py-20 md:py-28', className)}>
        <Reveal delay={delay}>{children}</Reveal>
    </section>
);

/** Serif section title with an optional intro and a link on the right. */
export const SectionHeader = ({ label, title, intro, action }: {
    label?: string; title: React.ReactNode; intro?: React.ReactNode;
    action?: { label: string; to?: string; href?: string };
}) => (
    <div className="mb-10 md:mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end border-t border-line pt-6">
        <div className="max-w-3xl">
            {label && <p className="label mb-4">{label}</p>}
            <h2 className="font-display text-[2.6rem] md:text-6xl leading-[0.98] tracking-tight text-ink">{title}</h2>
            {intro && <p className="mt-4 text-lg text-muted max-w-2xl leading-relaxed">{intro}</p>}
        </div>
        {action && (action.to ? (
            <Link to={action.to} className="group inline-flex items-center gap-2 text-ink font-medium">
                <span className="link-underline">{action.label}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
        ) : (
            <a href={action.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-ink font-medium">
                <span className="link-underline">{action.label}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
        ))}
    </div>
);

/** Header block for inner pages. */
export const PageHeader = ({ label, title, intro, children }: { label: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) => (
    <header className="pt-32 md:pt-40 pb-12 md:pb-16">
        <Container>
            <motion.div initial="hidden" animate="show" variants={stagger(0.1)}>
                <motion.p variants={fadeUp} className="label mb-6">{label}</motion.p>
                <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-8xl leading-[0.95] tracking-tight text-ink max-w-4xl">{title}</motion.h1>
                {intro && <motion.p variants={fadeUp} className="mt-6 text-lg md:text-xl text-muted max-w-2xl leading-relaxed">{intro}</motion.p>}
                {children && <motion.div variants={fadeUp} className="mt-8">{children}</motion.div>}
            </motion.div>
        </Container>
    </header>
);
