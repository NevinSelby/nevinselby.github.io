import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowSwap } from '../motion/Reveal';
import { Squiggle } from '../motion/Doodles';
import { Navbar } from './Navbar';
import { SocialLinks } from '../ui/SocialLinks';
import { ChatWidget } from '../chat/ChatWidget';
import { data } from '@/content/data';

const elsewhere = [
    { label: 'IterAI newsletter', href: data.profile.social.newsletter },
    { label: 'Plus100', href: 'https://plus100.onrender.com' },
    { label: 'YouTube', href: data.profile.social.youtube },
    { label: 'Chess.com', href: data.profile.social.chess },
    { label: 'Resume', href: data.profile.resume },
];

const Footer = () => {
    return (
        <footer className="relative bg-ink text-paper overflow-hidden [@media(min-width:768px)_and_(min-height:860px)]:sticky [@media(min-width:768px)_and_(min-height:860px)]:bottom-0 [@media(min-width:768px)_and_(min-height:860px)]:z-0">
            <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-20 md:pt-28 pb-10">
                <h2 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-3xl">Say <Squiggle delay={0.3}>hello</Squiggle>.</h2>
                <p className="mt-5 text-lg text-paper/70 max-w-xl leading-relaxed">Work, Plus100, IterAI, or something you think I should build. Email is the quickest way to reach me.</p>
                <a href={`mailto:${data.profile.email}`} className="group mt-8 inline-flex items-center gap-3 text-xl md:text-3xl font-medium break-all">
                    <span className="link-underline">{data.profile.email}</span>
                    <ArrowSwap diagonal className="w-6 h-6" />
                </a>

                <div className="mt-20 grid gap-10 sm:grid-cols-2 md:grid-cols-4 border-t border-paper/15 pt-10 text-sm">
                    <div>
                        <p className="label !text-paper/50 mb-4">Nevin John Selby</p>
                        <p className="text-paper/70 leading-relaxed">AI engineer in Chicago.</p>
                    </div>
                    <div>
                        <p className="label !text-paper/50 mb-4">Explore</p>
                        <ul className="space-y-2">
                            {[['About', '/about'], ['Projects', '/projects'], ['Experience', '/experience'], ['Writing', '/newsletter'], ['Media', '/media'], ['Publications', '/publications']].map(([l, to]) => (
                                <li key={to}><Link to={to} className="text-paper/80 hover:text-paper link-underline">{l}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="label !text-paper/50 mb-4">Elsewhere</p>
                        <ul className="space-y-2">
                            {elsewhere.map(e => (
                                <li key={e.label}><a href={e.href} target="_blank" rel="noreferrer" className="text-paper/80 hover:text-paper link-underline">{e.label}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="label !text-paper/50 mb-4">Follow</p>
                        <SocialLinks className="[&_a]:text-paper/60 [&_a:hover]:text-paper" />
                    </div>
                </div>

                <div className="mt-16 flex flex-col sm:flex-row gap-2 justify-between text-xs text-paper/50">
                    <p>© {new Date().getFullYear()} Nevin John Selby</p>
                </div>
            </div>
        </footer>
    );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[45]" />
        <Navbar />
        <main className="relative z-10 flex-grow bg-paper pb-24 shadow-[0_30px_60px_-20px_rgba(21,23,28,0.35)]">{children}</main>
        <Footer />
        <ChatWidget />
    </div>
);
