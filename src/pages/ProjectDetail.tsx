import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { buttonVariants } from '@/components/ui/Button';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';
import { ProjectImage } from '@/components/ProjectCard';

const ProjectDetail = () => {
    const { slug } = useParams();
    const index = data.projects.findIndex(p => p.slug === slug);
    const project = data.projects[index];
    if (!project) return <Navigate to="/projects" replace />;
    const next = data.projects[(index + 1) % data.projects.length];

    const sections = [
        { label: 'The problem', body: project.problem },
        { label: 'The approach', body: project.approach },
    ].filter(s => s.body);

    return (
        <>
            <SEO title={project.title} description={project.description} path={`#/projects/${project.slug}`} />
            <PageHeader
                label={`Project${project.period ? ` · ${project.period}` : ''}`}
                title={<span className={/\d/.test(project.title) ? 'font-sans font-semibold tracking-tight' : ''}>{project.title}</span>}
                intro={project.subtitle || project.description}
            >
                <div className="flex flex-wrap gap-3">
                    {project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer" className={buttonVariants({})}>{project.liveLabel || 'Open live app'} <ArrowUpRight className="w-4 h-4" /></a>}
                    {project.links.github && <a href={project.links.github} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'secondary' })}><Github className="w-4 h-4" /> View code</a>}
                </div>
            </PageHeader>

            <Container>
                <Link to="/projects" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink mb-8"><ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> All projects</Link>
                <Reveal><ProjectImage project={project} className="aspect-[16/9] rounded-2xl border border-line" /></Reveal>

                <div className="mt-16 md:mt-24 grid lg:grid-cols-[1fr_300px] gap-12 lg:gap-20">
                    <div className="space-y-14">
                        {!project.problem && <Reveal><p className="text-xl text-ink-2 leading-relaxed">{project.description}</p></Reveal>}
                        {sections.map((s, i) => (
                            <Reveal key={s.label}>
                                <p className="label mb-4"><span className="text-primary mr-3">{String(i + 1).padStart(2, '0')}</span>{s.label}</p>
                                <p className="text-xl text-ink-2 leading-relaxed">{s.body}</p>
                            </Reveal>
                        ))}
                        {project.results.length > 0 && (
                            <Reveal>
                                <p className="label mb-6"><span className="text-primary mr-3">{String(sections.length + 1).padStart(2, '0')}</span>Results</p>
                                <ul className="grid sm:grid-cols-2 gap-4">
                                    {project.results.map(r => (
                                        <li key={r} className="panel p-5 text-ink leading-relaxed">{r}</li>
                                    ))}
                                </ul>
                            </Reveal>
                        )}
                    </div>
                    <Reveal className="space-y-8 lg:sticky lg:top-28 self-start">
                        {project.proofPoint && (
                            <div className="rounded-xl bg-ink text-paper p-6">
                                <p className="label !text-paper/50 mb-2">Proof</p>
                                <p className={/\d/.test(project.proofPoint) ? 'text-2xl font-semibold tracking-tight leading-snug' : 'font-display text-3xl leading-tight'}>{project.proofPoint}</p>
                            </div>
                        )}
                        {project.techStack.length > 0 && (
                            <div>
                                <p className="label mb-3">Tools &amp; methods</p>
                                <div className="flex flex-wrap gap-2">{project.techStack.map(t => <span key={t} className="rounded-full border border-line bg-white/60 px-3 py-1 text-sm text-ink-2">{t}</span>)}</div>
                            </div>
                        )}
                        {(project.categories || []).length > 0 && (
                            <div>
                                <p className="label mb-3">Categories</p>
                                <p className="text-ink-2">{project.categories!.join(' · ')}</p>
                            </div>
                        )}
                    </Reveal>
                </div>

                {next && next.slug !== project.slug && (
                    <Link to={next.problem ? `/projects/${next.slug}` : '/projects'} className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-8">
                        <span><span className="label">Next project</span><span className={`block mt-2 text-4xl md:text-6xl text-ink group-hover:text-primary transition-colors ${/\d/.test(next.title) ? 'font-semibold tracking-tight' : 'font-display'}`}>{next.title}</span></span>
                        <ArrowRight className="w-8 h-8 text-muted transition-transform group-hover:translate-x-2 group-hover:text-primary" />
                    </Link>
                )}
            </Container>
        </>
    );
};

export default ProjectDetail;
