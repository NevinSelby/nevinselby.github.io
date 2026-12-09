import { useState } from 'react';
import { ArrowUpRight, Calendar, Check, Copy, Linkedin, Send } from 'lucide-react';
import { data } from '@/content/data';
import { SEO } from '@/components/layout/SEO';
import { Button } from '@/components/ui/Button';
import { Container, PageHeader, Reveal } from '@/components/ui/Section';
import { XIcon } from '@/components/ui/SocialLinks';

const Contact = () => {
    const { profile } = data;
    const [copied, setCopied] = useState(false);
    const [form, setForm] = useState({ name: '', message: '' });

    const copy = async () => {
        await navigator.clipboard.writeText(profile.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // There's no backend on GitHub Pages, so the form opens the visitor's email app with the message filled in.
    const send = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Hello from ${form.name || 'your website'}`);
        const body = encodeURIComponent(form.message);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    };

    const channels = [
        { Icon: Linkedin, label: 'LinkedIn', sub: 'For work and hiring', href: profile.linkedin },
        { Icon: XIcon, label: 'X · @nevin_selby', sub: 'Quick questions in DMs', href: profile.social.x },
        ...(profile.social.calendly ? [{ Icon: Calendar, label: 'Book 30 minutes', sub: 'Calendly', href: profile.social.calendly }] : []),
    ];

    return (
        <>
            <SEO title="Contact" description="Get in touch with Nevin Selby, AI Engineer in Chicago." path="#/contact" />
            <PageHeader label="Contact" title="Get in touch"
                intro="Questions about my work, Plus100 or IterAI, or an idea you think I should build. I read everything." />
            <Container className="grid lg:grid-cols-12 gap-12">
                <Reveal className="lg:col-span-5 space-y-4">
                    <div className="rounded-xl bg-ink text-paper p-6">
                        <p className="label !text-paper/50">Email, fastest reply</p>
                        <p className="mt-3 text-xl md:text-2xl font-medium break-all">{profile.email}</p>
                        <div className="mt-5 flex gap-2">
                            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-ink transition-colors">Write an email <ArrowUpRight className="w-4 h-4" /></a>
                            <button onClick={copy} className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-paper/20 text-sm hover:bg-paper/10 transition-colors" aria-live="polite">
                                {copied ? <><Check className="w-4 h-4 text-success" /> Copied</> : <><Copy className="w-4 h-4" /> Copy</>}
                            </button>
                        </div>
                    </div>
                    {channels.map(c => (
                        <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-xl border border-line bg-white/70 p-5 hover:border-ink/30 transition-colors">
                            <span className="w-10 h-10 rounded-full bg-paper-2 flex items-center justify-center text-ink"><c.Icon className="w-4 h-4" /></span>
                            <span className="flex-1"><span className="block font-medium text-ink">{c.label}</span><span className="text-sm text-muted">{c.sub}</span></span>
                            <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                        </a>
                    ))}
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7">
                    <form onSubmit={send} className="panel p-6 md:p-10 space-y-6">
                        <label className="block">
                            <span className="label">Your name</span>
                            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe"
                                className="mt-2 w-full border-b border-line bg-transparent py-3 text-lg text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink" />
                        </label>
                        <label className="block">
                            <span className="label">Message</span>
                            <textarea required rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Hi Nevin, I'd love to talk about…"
                                className="mt-2 w-full border-b border-line bg-transparent py-3 text-lg text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink resize-none" />
                        </label>
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <p className="text-sm text-muted">Opens your email app with this message.</p>
                            <Button type="submit" size="lg">Send message <Send className="w-4 h-4" /></Button>
                        </div>
                    </form>
                </Reveal>
            </Container>
        </>
    );
};

export default Contact;
