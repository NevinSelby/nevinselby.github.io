import { Link } from 'react-router-dom';
import { Github } from 'lucide-react';
import { ArrowSwap, ImageReveal } from './motion/Reveal';
import type { Project } from '@/content/types';

export const ProjectImage = ({ project, className = '' }: { project: Project; className?: string }) => (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
        {project.image ? (
            <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        ) : (
            <div className="w-full h-full flex items-end p-6 md:p-8">
                <span className="font-display text-5xl md:text-6xl text-ink/80 leading-none">{project.title}</span>
            </div>
        )}
    </div>
);

export const ProjectCard = ({ project }: { project: Project }) => {
    // Projects without a written case study (Plus100) link straight to the live site.
    const hasCaseStudy = Boolean(project.problem);
    const primaryHref = hasCaseStudy ? undefined : project.links.live;

    const body = (
        <>
            <ImageReveal className="rounded-lg border border-line">
                <ProjectImage project={project} className="aspect-[16/10]" />
            </ImageReveal>
            <div className="pt-5 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between gap-4">
                    {/* Instrument Serif draws 1 like l, so titles with digits (Plus100) use the sans. */}
                <h3 className={`${/\d/.test(project.title) ? 'font-sans font-semibold tracking-tight text-2xl' : 'font-display text-3xl'} text-ink leading-tight`}>
                        {project.title}
                    </h3>
                    <ArrowSwap diagonal className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
                </div>
                {project.subtitle && <p className="mt-1 text-ink-2">{project.subtitle}</p>}
                <p className="mt-3 text-muted leading-relaxed line-clamp-2">{project.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                    {project.proofPoint && (
                        <span className="text-sm font-medium text-ink">{project.proofPoint}</span>
                    )}
                    {(project.categories || []).slice(0, 3).map(c => <span key={c} className="label !text-[10px]">{c}</span>)}
                </div>
            </div>
        </>
    );

    return (
        <article className="group relative flex flex-col h-full">
            {primaryHref ? (
                <a href={primaryHref} target="_blank" rel="noreferrer" className="flex flex-col flex-1">{body}</a>
            ) : (
                <Link to={`/projects/${project.slug}`} className="flex flex-col flex-1">{body}</Link>
            )}
            {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-paper/90 backdrop-blur border border-line flex items-center justify-center text-ink sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity">
                    <Github className="w-4 h-4" />
                </a>
            )}
        </article>
    );
};
