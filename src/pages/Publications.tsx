import { ArrowUpRight, BookOpen } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';

const Publications = () => (
    <>
        <SEO title="Publications" description="Nevin Selby's research on stock price forecasting and trading with deep learning and reinforcement learning." path="#/publications" />
        <PageHeader label="Publications" title="Publications"
            intro="Papers on forecasting stock prices and making trading decisions with neural networks." />
        <Container>
            <ul className="border-t border-line">
                {data.publications.map((p, i) => (
                    <Reveal as="li" key={p.link} delay={i * 0.05} className="border-b border-line">
                        <a href={p.link} target="_blank" rel="noreferrer" className="group grid grid-cols-[40px_1fr_auto] gap-x-6 py-8 items-baseline">
                            <span className="label !text-primary">{String(i + 1).padStart(2, '0')}</span>
                            <span>
                                <span className="block font-display text-3xl md:text-4xl text-ink leading-tight group-hover:text-primary transition-colors">{p.title}</span>
                                <span className="block mt-3 text-muted">{p.summary}</span>
                                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink"><BookOpen className="w-4 h-4" /><span className="link-underline">View on Google Scholar</span></span>
                            </span>
                            <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
                        </a>
                    </Reveal>
                ))}
            </ul>
        </Container>
    </>
);

export default Publications;
