import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowSwap } from '@/components/motion/Reveal';
import { MapPin } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';

const Experience = () => {
    const { experience, education } = data;
    const certifications = data.certifications || [];
    // The timeline's line fills in as you scroll through it.
    const timeline = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 70%', 'end 60%'] });
    const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
    return (
        <>
            <SEO title="Experience" description="Nevin Selby's experience: AI Engineer at Zion Cloud Solutions, Data Scientist at Wisconsin School of Business, AI Research Assistant at UW–Madison." path="#/experience" />
            <PageHeader label="Experience" title="Experience"
                intro="AI engineering in Chicago now; data science and research at UW–Madison before that." />
            <Container>
                <ol ref={timeline} className="relative border-l border-line ml-2 md:ml-[150px]">
                    <motion.span aria-hidden className="absolute -left-px top-0 bottom-0 w-px bg-ink origin-top" style={{ scaleY: fill }} />
                    {experience.map((role, i) => (
                        <Reveal as="li" key={role.slug} delay={i * 0.05} className="relative pl-8 md:pl-12 pb-16 last:pb-4">
                            <span className={`absolute -left-[5px] top-3 w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-ink' : 'bg-ink/25'}`} />
                            <p className="label md:absolute md:-left-[150px] md:w-[120px] md:top-2 md:text-right mb-2">{role.period}</p>
                            <Link to={`/experience/${role.slug}`} className="group block">
                                <h2 className="font-display text-4xl md:text-5xl text-ink group-hover:text-primary transition-colors">{role.role}</h2>
                                <p className="mt-1 text-lg text-ink-2">{role.company}</p>
                                {role.location && <p className="mt-1 text-sm text-muted flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{role.location}</p>}
                                <ul className="mt-5 space-y-2 max-w-3xl">
                                    {role.description.slice(0, 4).map(h => (
                                        <li key={h} className="flex gap-3 text-ink-2 leading-relaxed"><span className="mt-[0.7rem] w-1 h-1 rounded-full bg-ink/40 shrink-0" />{h}</li>
                                    ))}
                                </ul>
                                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink"><span className="link-underline">More about this role</span><ArrowSwap className="w-3.5 h-3.5" /></span>
                            </Link>
                        </Reveal>
                    ))}
                </ol>

                <div className="mt-20 grid md:grid-cols-2 gap-6">
                    <Reveal className="border-t border-line pt-6">
                        <p className="label mb-6">Education</p>
                        <ul className="space-y-6">
                            {education.map(ed => (
                                <li key={ed.school}>
                                    <p className="font-display text-3xl text-ink">{ed.degree}</p>
                                    <p className="text-ink-2">{ed.school}</p>
                                    <p className="label mt-1">{ed.period}{ed.highlights?.length ? ` · ${ed.highlights.join(' · ')}` : ''}</p>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    {certifications.length > 0 && (
                        <Reveal delay={0.08} className="border-t border-line pt-6">
                            <p className="label mb-6">Certifications</p>
                            <ul className="space-y-6">
                                {certifications.map(c => (
                                    <li key={c.name}>
                                        <p className="font-display text-3xl text-ink">{c.name}</p>
                                        <p className="text-ink-2">{c.issuer}</p>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    )}
                </div>
            </Container>
        </>
    );
};

export default Experience;
