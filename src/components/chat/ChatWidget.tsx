import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { STARTER_QUESTIONS, type Reply } from '@/lib/assistant';
import { respond, type Turn } from '@/lib/chat';
import { ASSISTANT_URL } from '@/lib/config';
import { EASE } from '../ui/motion';
import { OPEN_ASSISTANT } from '@/lib/events';

type Message = { id: number; from: 'user' | 'bot'; text: string; reply?: Reply; streaming?: boolean };


let nextId = 1;
const welcome: Message = {
    id: 0, from: 'bot', text: '',
    reply: { text: "I can answer questions about Nevin's work, projects, Plus100 and IterAI, using what's on this site.", suggestions: STARTER_QUESTIONS },
};

export const ChatWidget = () => {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([welcome]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const listRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const messagesRef = useRef(messages);
    messagesRef.current = messages;
    const busy = useRef(false);

    const ask = async (question: string) => {
        const q = question.trim();
        if (!q || busy.current) return;
        busy.current = true;
        const history: Turn[] = messagesRef.current.filter(m => m.id !== 0).map(m => ({
            role: m.from === 'user' ? 'user' : 'model',
            text: m.from === 'user' ? m.text : m.reply?.text ?? '',
        }));
        const id = nextId++;
        const put = (msg: Message) => setMessages(list => list.some(m => m.id === id) ? list.map(m => m.id === id ? msg : m) : [...list, msg]);

        setMessages(m => [...m, { id: nextId++, from: 'user', text: q }]);
        setInput('');
        setTyping(true);
        const reply = await respond(q, history, text => {
            setTyping(false);
            put({ id, from: 'bot', text: '', reply: { text }, streaming: true });
        });
        setTyping(false);
        put({ id, from: 'bot', text: '', reply });
        busy.current = false;
    };

    useEffect(() => {
        const onOpen = (e: Event) => {
            setOpen(true);
            const q = (e as CustomEvent<string | undefined>).detail;
            if (q) ask(q);
        };
        window.addEventListener(OPEN_ASSISTANT, onOpen);
        return () => window.removeEventListener(OPEN_ASSISTANT, onOpen);
    });

    useEffect(() => {
        if (open) setTimeout(() => inputRef.current?.focus(), 250);
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    useEffect(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
    }, [messages, typing]);

    return (
        <>
            <AnimatePresence>
                {!open && (
                    <motion.button
                        key="launcher"
                        initial={{ opacity: 0, y: 16, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.9 }}
                        transition={{ duration: 0.4, ease: EASE, delay: 0.6 }}
                        onClick={() => setOpen(true)}
                        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[35] flex items-center gap-2 rounded-full bg-ink text-paper p-2.5 sm:pl-3 sm:pr-4 h-12 shadow-[0_12px_40px_-12px_rgba(21,23,28,0.55)] hover:-translate-y-0.5 transition-transform"
                        aria-label="Ask about Nevin"
                    >
                        <span className="relative flex w-7 h-7 items-center justify-center rounded-full bg-primary">
                            <MessageCircle className="w-4 h-4" />
                        </span>
                        <span className="hidden sm:inline text-sm font-medium">Ask about Nevin</span>
                    </motion.button>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key="panel"
                        role="dialog" aria-label="Ask about Nevin"
                        initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.97 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="fixed z-[58] bottom-0 right-0 sm:bottom-5 sm:right-5 w-full sm:w-[400px] h-[85dvh] sm:h-[600px] sm:max-h-[calc(100dvh-40px)] flex flex-col bg-paper border border-line sm:rounded-2xl rounded-t-2xl shadow-[0_30px_80px_-20px_rgba(21,23,28,0.35)] overflow-hidden origin-bottom-right"
                    >
                        <div className="flex items-center gap-3 px-4 h-16 border-b border-line bg-white/60">
                            <img src="nevin.jpg" alt="" className="w-9 h-9 rounded-full object-cover" />
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-ink leading-tight">Ask about Nevin</p>
                                <p className="text-xs text-muted">{ASSISTANT_URL ? 'Gemini, reading only this site. Can be wrong.' : 'Answers come from this site'}</p>
                            </div>
                            <button onClick={() => setOpen(false)} className="p-2 -mr-2 text-muted hover:text-ink" aria-label="Close assistant"><X className="w-5 h-5" /></button>
                        </div>

                        <div ref={listRef} data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-4" aria-live="polite">
                            {messages.map(m => m.from === 'user' ? (
                                <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                                    <p className="max-w-[85%] rounded-2xl rounded-br-md bg-ink text-paper px-4 py-2.5 text-[15px]">{m.text}</p>
                                </motion.div>
                            ) : (
                                <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className="max-w-[92%]">
                                    <BotReply reply={m.reply!} streaming={m.streaming} onAsk={ask} onNavigate={() => setOpen(false)} />
                                </motion.div>
                            ))}
                            {typing && (
                                <div className="flex gap-1 px-4 py-3 w-fit rounded-2xl rounded-bl-md bg-white border border-line" aria-label="Typing">
                                    {[0, 1, 2].map(i => (
                                        <motion.span key={i} className="w-1.5 h-1.5 rounded-full bg-muted"
                                            animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />
                                    ))}
                                </div>
                            )}
                        </div>

                        <form onSubmit={e => { e.preventDefault(); ask(input); }} className="p-3 border-t border-line bg-white/60">
                            <div className="flex items-center gap-2 rounded-full border border-line bg-white pl-4 pr-1.5 h-12 focus-within:border-ink/40 transition-colors">
                                <input
                                    ref={inputRef}
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    placeholder="Ask anything about Nevin…"
                                    className="flex-1 bg-transparent text-[15px] text-ink placeholder:text-muted/70 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
                                    aria-label="Your question"
                                />
                                <button type="submit" disabled={!input.trim() || typing} aria-label="Send"
                                    className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-30 transition-opacity">
                                    <ArrowUp className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

/** Turns URLs and email addresses in model text into links. */
const linkify = (text: string) =>
    text.split(/(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g).map((part, i) => {
        if (i % 2 === 0) return part;
        const url = part.replace(/[.,;:]+$/, '');
        const tail = part.slice(url.length);
        const href = url.includes('@') && !url.startsWith('http') ? `mailto:${url}` : url;
        return <span key={i}><a href={href} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2 break-all">{url.replace(/^https?:\/\//, '')}</a>{tail}</span>;
    });

/** Paragraphs, with lines starting "- " shown as bullets. */
const RichText = ({ text, streaming }: { text: string; streaming?: boolean }) => {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    return (
        <div className="space-y-1.5">
            {lines.map((l, i) => l.startsWith('- ') ? (
                <p key={i} className="flex gap-2"><span className="mt-2.5 w-1 h-1 rounded-full bg-primary shrink-0" /><span>{linkify(l.slice(2))}</span></p>
            ) : <p key={i}>{linkify(l)}</p>)}
            {streaming && <span className="inline-block w-1.5 h-4 -mb-0.5 bg-ink/60 animate-pulse" aria-hidden />}
        </div>
    );
};

const BotReply = ({ reply, streaming, onAsk, onNavigate }: { reply: Reply; streaming?: boolean; onAsk: (q: string) => void; onNavigate: () => void }) => (
    <div className="space-y-2.5">
        <div className="rounded-2xl rounded-bl-md bg-white border border-line px-4 py-3 text-[15px] leading-relaxed text-ink-2">
            <RichText text={reply.text} streaming={streaming} />
            {reply.bullets && reply.bullets.length > 0 && (
                <ul className="mt-2 space-y-1.5">
                    {reply.bullets.map((b, i) => (
                        <li key={i} className="flex gap-2"><span className="mt-2.5 w-1 h-1 rounded-full bg-primary shrink-0" /><span>{b}</span></li>
                    ))}
                </ul>
            )}
        </div>
        {reply.links && reply.links.length > 0 && (
            <div className="flex flex-col gap-1.5">
                {reply.links.map(l => {
                    const cls = 'group flex items-center justify-between gap-3 rounded-xl border border-line bg-white/70 px-3 py-2 text-sm text-ink hover:border-primary/40 hover:text-primary transition-colors';
                    return l.to ? (
                        <Link key={l.label} to={l.to} onClick={onNavigate} className={cls}>
                            <span className="line-clamp-1">{l.label}</span><ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                    ) : (
                        <a key={l.label} href={l.href} target={l.href?.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className={cls}>
                            <span className="line-clamp-1">{l.label}</span><ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    );
                })}
            </div>
        )}
        {!streaming && reply.suggestions && (
            <div className="flex flex-wrap gap-1.5 pt-1">
                {reply.suggestions.map(s => (
                    <button key={s} onClick={() => onAsk(s)} className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs text-ink-2 hover:border-ink/40 hover:text-ink transition-colors">
                        {s}
                    </button>
                ))}
            </div>
        )}
    </div>
);
