import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { buttonVariants } from '@/components/ui/Button';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';
import { SocialLinks } from '@/components/ui/SocialLinks';

const About = () => {
    const { profile, experience, education, skills } = data;
    const certs = data.certifications || [];
    const facts = [
        { label: 'Based in', value: profile.location },
        { label: 'Works at', value: `${experience[0].company}` },
        { label: 'Studied', value: education.map(e => e.school.replace('University of Wisconsin - Madison', 'UW–Madison')).join(' · ') },
        ...(certs.length ? [{ label: 'Certified', value: `${certs.length}× Google Cloud` }] : []),
        { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    ];

    return (
        <>
            <SEO title="About" description={`About ${profile.name}: ${profile.oneLiner}`} path="#/about" />
            <PageHeader label="About" title="Hi, I'm Nevin." />

            <Container className="grid lg:grid-cols-12 gap-12 lg:gap-16">
                <aside className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28 space-y-8">
                        <Reveal>
                            <img src="nevin.jpg" alt="Nevin John Selby" className="w-full max-w-sm aspect-square object-cover rounded-lg" />
                        </Reveal>
                        <Reveal delay={0.1}>
                            <dl className="border-t border-line">
                                {facts.map(f => (
                                    <div key={f.label} className="flex items-start gap-3 py-3 border-b border-line">
                                        <dt className="label w-20 shrink-0 pt-1">{f.label}</dt>
                                        <dd className="text-ink text-[15px] break-words min-w-0">{f.href ? <a href={f.href} className="link-underline">{f.value}</a> : f.value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <SocialLinks className="mt-6" />
                        </Reveal>
                    </div>
                </aside>

                <div className="lg:col-span-8 space-y-20">
                    <Reveal className="space-y-6 text-xl text-ink-2 leading-relaxed max-w-2xl">
                        {profile.bio.map((p, i) => <p key={i} className={i === 0 ? 'text-2xl md:text-[1.75rem] text-ink leading-snug' : ''}>{p}</p>)}
                    </Reveal>

                    <Reveal>
                        <p className="label mb-4">Tools I use</p>
                        <dl className="border-t border-line text-[15px]">
                            {skills.filter(s => !/competenc/i.test(s.category)).map(s => (
                                <div key={s.category} className="grid sm:grid-cols-[180px_1fr] gap-x-6 gap-y-1 py-3 border-b border-line">
                                    <dt className="text-muted">{s.category}</dt>
                                    <dd className="text-ink">{s.skills.join(', ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>

                    <Reveal className="flex flex-wrap gap-3">
                        <Link to="/projects" className={buttonVariants({})}>See my work <ArrowRight className="w-4 h-4" /></Link>
                        <a href={profile.resume} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'secondary' })}>Resume <ArrowUpRight className="w-4 h-4" /></a>
                    </Reveal>
                </div>
            </Container>
        </>
    );
};

export default About;
