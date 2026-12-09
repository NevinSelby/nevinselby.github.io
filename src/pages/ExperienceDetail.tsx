import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, MapPin } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';

const ExperienceDetail = () => {
    const { slug } = useParams();
    const index = data.experience.findIndex(e => e.slug === slug);
    const role = data.experience[index];
    if (!role) return <Navigate to="/experience" replace />;
    const next = data.experience[(index + 1) % data.experience.length];

    return (
        <>
            <SEO title={`${role.role} at ${role.company}`} description={role.description[0] || `${role.role} at ${role.company}.`} path={`#/experience/${role.slug}`} />
            <PageHeader label={role.company} title={role.role}>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
                    <span className="flex items-center gap-2"><Calendar className="w-4 h-4" />{role.period}</span>
                    {role.location && <span className="flex items-center gap-2"><MapPin className="w-4 h-4" />{role.location}</span>}
                </div>
            </PageHeader>
            <Container>
                <Link to="/experience" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink mb-12"><ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> Full timeline</Link>
                <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-20">
                    <div className="space-y-6">
                        <p className="label">The role</p>
                        {role.description.map((p, i) => (
                            <Reveal key={i} delay={i * 0.04}><p className={i === 0 ? 'text-2xl text-ink leading-snug' : 'text-lg text-ink-2 leading-relaxed'}>{p}</p></Reveal>
                        ))}
                    </div>
                    <Reveal className="lg:sticky lg:top-28 self-start rounded-xl bg-ink text-paper p-6 md:p-8">
                        <p className="label !text-paper/50 mb-5">In numbers</p>
                        <ul className="space-y-4">
                            {role.highlights.map(h => (
                                <li key={h} className="flex gap-3 text-paper/90"><span className="mt-2.5 w-1 h-1 rounded-full bg-primary shrink-0" />{h}</li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
                {next && next.slug !== role.slug && (
                    <Link to={`/experience/${next.slug}`} className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-8">
                        <span><span className="label">Next role</span><span className="block mt-2 font-display text-4xl md:text-6xl text-ink group-hover:text-primary transition-colors">{next.role}</span><span className="text-muted">{next.company}</span></span>
                        <ArrowRight className="w-8 h-8 shrink-0 text-muted transition-transform group-hover:translate-x-2 group-hover:text-primary" />
                    </Link>
                )}
            </Container>
        </>
    );
};

export default ExperienceDetail;
