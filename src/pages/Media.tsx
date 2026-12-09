import { ArrowUpRight, Instagram, Play, Youtube } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { buttonVariants } from '@/components/ui/Button';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';
import { XIcon } from '@/components/ui/SocialLinks';
import { ChessKnight } from 'lucide-react';

const Media = () => {
    const { videos = [], profile } = data;
    const [lead, ...rest] = videos;
    const channels = [
        { Icon: Instagram, name: 'Instagram', handle: '@nevinselby', about: 'Plus100 sports picks and the apps I build', href: profile.social.instagram },
        { Icon: XIcon, name: 'X', handle: '@nevin_selby', about: 'Sports predictions, market experiments and IterAI', href: profile.social.x },
        { Icon: Youtube, name: 'YouTube', handle: '@NevinSelby', about: 'Travel and life vlogs', href: profile.social.youtube },
        { Icon: ChessKnight, name: 'Chess.com', handle: 'NenPassant', about: 'Chess for fun. Challenges welcome', href: profile.social.chess },
    ];

    return (
        <>
            <SEO title="Media" description="Nevin Selby on YouTube, Instagram and X: travel vlogs, Plus100 sports picks and stock market experiments." path="#/media" />
            <PageHeader label="Media" title="Videos and posts"
                intro="Sports picks, market experiments, travel vlogs, and the occasional chess game." />
            <Container>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
                    {channels.map((c, i) => (
                        <Reveal key={c.name} delay={i * 0.06}>
                            <a href={c.href} target="_blank" rel="noreferrer" className="group flex flex-col h-full rounded-xl border border-line bg-white/70 p-6 hover:border-ink/30 hover:-translate-y-1 transition-all duration-300">
                                <div className="flex items-center justify-between">
                                    <span className="w-11 h-11 rounded-full bg-ink text-paper flex items-center justify-center"><c.Icon className="w-5 h-5" /></span>
                                    <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
                                </div>
                                <p className="mt-6 font-medium text-ink">{c.handle} <span className="text-muted font-normal">on {c.name}</span></p>
                                <p className="mt-1 text-sm text-muted">{c.about}</p>
                            </a>
                        </Reveal>
                    ))}
                </div>

                {lead && (
                    <Reveal>
                        <p className="label mb-6">Latest on YouTube</p>
                        <a href={lead.link} target="_blank" rel="noreferrer" className="group grid lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-8 relative aspect-video rounded-2xl overflow-hidden border border-line">
                                <img src={lead.thumbnail} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                                <span className="absolute inset-0 flex items-center justify-center"><span className="w-16 h-16 rounded-full bg-paper/90 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform"><Play className="w-6 h-6 fill-current ml-1" /></span></span>
                            </div>
                            <div className="lg:col-span-4">
                                <p className="label">{lead.date}</p>
                                <h2 className="mt-3 text-3xl font-medium tracking-tight leading-tight text-ink group-hover:text-primary transition-colors">{lead.title}</h2>
                                <span className={buttonVariants({ variant: 'secondary', className: 'mt-6' })}>Watch on YouTube <ArrowUpRight className="w-4 h-4" /></span>
                            </div>
                        </a>
                    </Reveal>
                )}

                {rest.length > 0 && (
                    <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                        {rest.map((v, i) => (
                            <Reveal key={v.link} delay={(i % 3) * 0.06}>
                                <a href={v.link} target="_blank" rel="noreferrer" className="group block">
                                    <div className="relative aspect-video rounded-xl overflow-hidden border border-line bg-paper-2">
                                        <img src={v.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><span className="w-12 h-12 rounded-full bg-paper/90 flex items-center justify-center"><Play className="w-5 h-5 fill-current ml-0.5" /></span></span>
                                    </div>
                                    <p className="mt-3 font-medium text-ink leading-snug line-clamp-2 group-hover:text-primary transition-colors">{v.title}</p>
                                    <p className="label mt-1">{v.date}</p>
                                </a>
                            </Reveal>
                        ))}
                    </div>
                )}
            </Container>
        </>
    );
};

export default Media;
