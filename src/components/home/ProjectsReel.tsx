import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { data } from '@/content/data';
import type { Project } from '@/content/types';
import { Container, SectionHeader } from '@/components/ui/Section';
import { ProjectCard, ProjectImage } from '@/components/ProjectCard';
import { ArrowSwap } from '@/components/motion/Reveal';
import { useMediaQuery } from '@/components/motion/hooks';

const projects = data.projects;

/** Where a card links: Plus100 has no case study, so it opens the live site. */
const href = (p: Project) => (p.problem ? { to: `/projects/${p.slug}` } : { href: p.links.live });

const ReelCard = ({ project, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) => {
    // The screenshot slides inside its frame a little slower than the card moves.
    const x = useTransform(progress, [0, 1], ['-7%', '7%']);
    const link = href(project);
    const body = (
        <>
            <div className="relative overflow-hidden rounded-xl bg-paper/5 aspect-[16/10]">
                <motion.div className="absolute inset-0 scale-[1.18] will-change-transform" style={{ x }}>
                    <ProjectImage project={project} className="w-full h-full" />
                </motion.div>
            </div>
            <div className="mt-6 grid grid-cols-[auto_1fr_auto] gap-x-5 items-baseline">
                <span className="label !text-paper/50">{String(index + 1).padStart(2, '0')}</span>
                <div>
                    <h3 className={`${/\d/.test(project.title) ? 'font-sans font-semibold tracking-tight' : 'font-display'} text-3xl md:text-4xl leading-tight group-hover:text-primary-soft transition-colors`}>{project.title}</h3>
                    <p className="mt-1 text-paper/60">{project.subtitle}</p>
                    {project.proofPoint && <p className="mt-3 text-sm text-paper/90">{project.proofPoint}</p>}
                </div>
                <ArrowSwap diagonal className="w-6 h-6 text-paper/60 group-hover:text-paper" />
            </div>
        </>
    );
    const cls = 'group block shrink-0 w-[min(62vw,780px)]';
    return link.to
        ? <Link to={link.to} className={cls}>{body}</Link>
        : <a href={link.href} target="_blank" rel="noreferrer" className={cls}>{body}</a>;
};

/*
 * Pinned while you scroll down; the cards travel sideways instead. The section is exactly
 * as tall as the distance the track has to travel, so the motion maps 1:1 to the scroll.
 */
const PinnedReel = () => {
    const section = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const [distance, setDistance] = useState(0);

    useLayoutEffect(() => {
        const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
        measure();
        const ro = new ResizeObserver(measure);
        if (track.current) ro.observe(track.current);
        window.addEventListener('resize', measure);
        return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
    }, []);

    const { scrollYProgress: p } = useScroll({ target: section, offset: ['start start', 'end end'] });
    const x = useTransform(p, [0.04, 0.96], [0, -distance]);
    const bar = useTransform(p, [0.04, 0.96], [0, 1]);

    return (
        <section ref={section} className="relative bg-ink text-paper" style={{ height: `calc(100svh + ${distance}px)` }}>
            <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center gap-10">
                <Container className="flex items-end justify-between gap-6">
                    <div>
                        <p className="label !text-paper/50 mb-3">Selected work</p>
                        <h2 className="font-display text-[3.4rem] leading-none tracking-tight">Things I've built</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="w-40 h-px bg-paper/20 overflow-hidden"><motion.div className="h-full bg-paper origin-left" style={{ scaleX: bar }} /></div>
                        <Link to="/projects" className="group inline-flex items-center gap-2 font-medium"><span className="link-underline">All projects</span><ArrowSwap /></Link>
                    </div>
                </Container>
                <motion.div ref={track} style={{ x }} className="flex gap-12 w-max will-change-transform pl-[max(1.25rem,calc((100vw-72rem)/2+2rem))] pr-[12vw]">
                    {projects.map((pr, i) => <ReelCard key={pr.slug} project={pr} index={i} progress={p} />)}
                </motion.div>
            </div>
        </section>
    );
};

const StackedWork = () => (
    <section className="py-20 md:py-24">
        <Container>
            <SectionHeader title="Things I've built" action={{ label: 'All projects', to: '/projects' }} />
            <div className="grid md:grid-cols-2 gap-12">
                {projects.map(p => <ProjectCard key={p.slug} project={p} />)}
            </div>
        </Container>
    </section>
);

export const ProjectsReel = () => {
    const wide = useMediaQuery('(min-width: 1024px)');
    const reduce = useReducedMotion();
    return wide && !reduce ? <PinnedReel /> : <StackedWork />;
};
