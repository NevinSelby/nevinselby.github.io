import React from 'react';
import { motion } from 'framer-motion';
import { EASE, fadeUp, stagger } from './motion';
import { Link } from 'react-router-dom';
import { ArrowSwap, DrawLine, MaskText, ScrollReveal } from '../motion/Reveal';
import { cn } from './Button';

/** Fades its children up as they scroll into view, tied to scroll position. */
export const Reveal = ({ children, className, as = 'div' }: { children: React.ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'article' }) => (
    <ScrollReveal as={as} className={className}>{children}</ScrollReveal>
);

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
    <div className="mb-10 md:mb-14">
        <DrawLine />
        <div className="pt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-3xl">
            {label && <p className="label mb-4">{label}</p>}
            <h2 className="font-display text-[2.4rem] md:text-[3.4rem] leading-[1.02] tracking-tight text-ink"><MaskText>{title}</MaskText></h2>
            {intro && <p className="mt-4 text-lg text-muted max-w-2xl leading-relaxed">{intro}</p>}
        </div>
        {action && (action.to ? (
            <Link to={action.to} className="group inline-flex items-center gap-2 text-ink font-medium">
                <span className="link-underline">{action.label}</span>
                <ArrowSwap />
            </Link>
        ) : (
            <a href={action.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-ink font-medium">
                <span className="link-underline">{action.label}</span>
                <ArrowSwap />
            </a>
        ))}
        </div>
    </div>
);

/** Header block for inner pages. */
export const PageHeader = ({ label, title, intro, children }: { label: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) => (
    <header className="pt-32 md:pt-40 pb-12 md:pb-16">
        <Container>
            <motion.div initial="hidden" animate="show" variants={stagger(0.1)}>
                <motion.p variants={fadeUp} className="label mb-6">{label}</motion.p>
                <h1 className="font-display text-5xl md:text-7xl leading-[1] tracking-tight text-ink max-w-4xl overflow-hidden pb-[0.1em]">
                    <motion.span className="block" variants={{ hidden: { y: '105%' }, show: { y: '0%', transition: { duration: 0.9, ease: EASE } } }}>{title}</motion.span>
                </h1>
                {intro && <motion.p variants={fadeUp} className="mt-6 text-lg md:text-xl text-muted max-w-2xl leading-relaxed">{intro}</motion.p>}
                {children && <motion.div variants={fadeUp} className="mt-8">{children}</motion.div>}
            </motion.div>
        </Container>
    </header>
);
