import { data } from '@/content/data';
import type { Article } from '@/content/types';
import { curatedRepos } from '@/content/repos';
import { ASSISTANT_URL } from './config';

/*
 * The site assistant. It answers only from the site's own content (src/content), so it
 * can't make things up and needs no API key on a static GitHub Pages site.
 * Each intent scores the question by keyword hits; the best one writes the reply.
 * Anything unmatched falls back to a search across every item on the site.
 */

export type AssistantLink = { label: string; to?: string; href?: string };
export type Reply = {
    text: string; bullets?: string[]; links?: AssistantLink[]; suggestions?: string[];
    /** How the reply was found: an easter egg, a matched topic, a site search, or nothing. */
    source?: 'egg' | 'intent' | 'search' | 'none';
};

const { profile, experience, projects, education, skills, publications } = data;
const articles = data.articles || [];
const videos = data.videos || [];
const certifications = data.certifications || [];
const repos = data.githubRepos || [];
const postCount = data.newsletterPostCount || articles.length;
const plus100 = projects.find(p => p.slug === 'plus100');
const market = projects.find(p => p.slug === 'beating-the-market');

export const STARTER_QUESTIONS = [
    'Who is Nevin?',
    'What projects has Nevin built?',
    'What is Plus100?',
    'Can he beat the stock market?',
    'What does he do at Zion Cloud?',
    'How do I contact him?',
];

const STOPWORDS = new Set('a an the is are was were be been of to in on for and or with about what who whats how does do did can could would should his he him nevin nevins selby me you your i it its this that tell show give any some has have had from at by as into more'.split(' '));

export const normalize = (s: string) =>
    s.toLowerCase().replace(/[‐-―]/g, '-').replace(/[’']/g, '').replace(/[^a-z0-9+\-/ ]/g, ' ').replace(/\s+/g, ' ').trim();

const tokens = (s: string) => normalize(s).split(' ').filter(t => t.length > 1 && !STOPWORDS.has(t));

// Prefix match ("invest" matches "investing"); keys of 1-2 letters must match a whole word.
const has = (q: string, word: string) =>
    new RegExp(`(^|[^a-z0-9])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}${word.length <= 2 ? '([^a-z0-9]|$)' : ''}`).test(q);

const overlap = (q: string[], text: string) => {
    const t = new Set(tokens(text));
    return q.reduce((n, w) => n + (t.has(w) ? 1 : [...t].some(x => x.startsWith(w) && w.length > 3) ? 0.5 : 0), 0);
};

const articleLinks = (list: Article[]): AssistantLink[] => list.map(a => ({ label: a.title, href: a.link }));

const rankArticles = (q: string, pool: Article[], n = 3) => {
    const qt = tokens(q);
    return [...pool].map(a => ({ a, s: overlap(qt, `${a.title} ${a.summary} ${a.tags.join(' ')}`) }))
        .sort((x, y) => y.s - x.s).slice(0, n).map(x => x.a);
};

const contactLinks: AssistantLink[] = [
    { label: `Email ${profile.email}`, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'X @nevin_selby', href: profile.social.x },
    { label: 'Contact page', to: '/contact' },
];


/* Easter eggs: checked before everything else, always answered locally. */
const plus100Link: AssistantLink = { label: 'Plus100', href: 'https://plus100.onrender.com' };
const eggs: { test: RegExp; reply: () => Reply }[] = [
    {
        test: /\b(messi|ronaldo|cr7|goat debate)\b/,
        reply: () => ({
            text: "Plus100 has never officially been asked this, so here's the unofficial model: Messi 54%, Ronaldo 41%, and a 5% chance you're just here to start a fight. (The real model sticks to actual matches.)",
            links: [plus100Link],
        }),
    },
    {
        test: /\b(should i|can i|do i|would you) (buy|sell|invest|short)\b|\b(buy|sell|short) (tesla|tsla|nvidia|nvda|apple|aapl|bitcoin|btc|crypto|gamestop|gme)\b|\bstock tips?\b|\bwhat stocks? (should|to)\b/,
        reply: () => ({
            text: 'Nevin tested 150+ trading strategies and 148 of them lost to just holding the index. So: ask an index fund. (Not financial advice. Very much not.)',
            links: [{ label: 'See the 150-strategy experiment', to: '/projects/beating-the-market' }],
        }),
    },
    {
        test: /\b(single|girlfriend|boyfriend|dating|married|wife|relationship status)\b/,
        reply: () => ({ text: `He's committed to IterAI. ${postCount} posts and counting.`, links: [{ label: 'Read IterAI', href: profile.social.newsletter }] }),
    },
    {
        test: /\bare you (an? )?(ai|bot|robot|human|real|chatgpt|gpt)\b|\bwho (made|built|created) you\b|\bwhat model\b/,
        reply: () => ({
            text: ASSISTANT_URL
                ? `I'm a small assistant living on Nevin's site. Easy questions I answer myself; harder ones go to Google's Gemini, which only gets to read this site. Either way I'm not Nevin. He's at ${profile.email}.`
                : `I'm a small assistant living on Nevin's site. No big model here, just a lot of keyword matching against this site. I'm not Nevin; he's at ${profile.email}.`,
        }),
    },
    {
        test: /\b(tell me a joke|joke|make me laugh|something funny)\b/,
        reply: () => ({
            text: "Nevin's trading model made 14.3% a year. Just holding the same 42 stocks would have made 25.4%. He calls it 'a learning experience'.",
            links: [{ label: 'The full post-mortem', to: '/projects/beating-the-market' }],
        }),
    },
    {
        test: /\bmeaning of life\b/,
        reply: () => ({ text: '3 for 3. At least, that is what the Aug 30 Plus100 picks reel says.', links: [plus100Link] }),
    },
    {
        test: /\b(should i|why should i|why) hire\b|\bis (he|nevin) (any )?good$/,
        reply: () => ({
            text: `Short answer: yes. Longer answer: ${certifications.length}× Google Cloud certified, ships AI systems at Zion Cloud by day, and builds sports prediction models and trading backtests for fun. Draw your own conclusions.`,
            links: [{ label: 'Resume', href: profile.resume }, ...contactLinks.slice(0, 1)],
        }),
    },
];

type Intent = { keys: string[]; weight?: number; reply: (q: string) => Reply };

const intents: Intent[] = [
    // One intent per curated GitHub repo, so "tell me about the Etsy project" finds it.
    ...curatedRepos.filter(r => r.keys.length).map((r): Intent => ({
        keys: r.keys,
        weight: 3,
        reply: () => ({
            text: `${r.title}: ${r.description}`,
            links: [{ label: 'Code on GitHub', href: r.html_url }, ...(r.live ? [{ label: 'Live demo', href: r.live }] : [])],
        }),
    })),
    {
        keys: ['hi', 'hello', 'hey', 'yo', 'sup', 'good morning', 'good evening'],
        weight: 0.5,
        reply: () => ({
            text: "Hey! I'm the assistant on Nevin's site. Ask me about his work, Plus100, his war against the stock market, or how to reach him.",
            suggestions: STARTER_QUESTIONS.slice(0, 4),
        }),
    },
    {
        keys: ['who', 'about', 'introduce', 'background', 'bio', 'summary', 'himself', 'tell me'],
        weight: 0.8,
        reply: () => ({
            text: `${profile.name} is an AI Engineer at Zion Cloud Solutions in ${profile.location}. He builds apps for problems that annoy him: ML infrastructure at work, sports predictions on Plus100, testing trading strategies to see if he can beat the stock market, and the IterAI newsletter.`,
            bullets: [
                ...education.map(e => `${e.degree}, ${e.school}`),
                certifications.length ? `${certifications.length}× Google Cloud certified` : '',
                `${postCount} IterAI essays, ${publications.length} research publications`,
            ].filter(Boolean),
            links: [{ label: 'About Nevin', to: '/about' }, { label: 'Resume', href: profile.resume }],
            suggestions: ['What does he do at Zion Cloud?', 'What projects has Nevin built?'],
        }),
    },
    {
        keys: ['zion', 'current', 'currently', 'job', 'role', 'work', 'works', 'working', 'employer', 'company', 'day job'],
        reply: () => {
            const e = experience[0];
            return {
                text: `He's ${/^[aeiou]/i.test(e.role) ? 'an' : 'a'} ${e.role} at ${e.company} (${e.period}), a Google Cloud partner in the ${e.location}.`,
                bullets: e.description.slice(0, 4),
                links: [{ label: 'Role details', to: `/experience/${e.slug}` }, { label: 'Full timeline', to: '/experience' }],
                suggestions: ['What did he do before Zion?', 'Is he Google Cloud certified?'],
            };
        },
    },
    {
        keys: ['experience', 'career', 'before', 'previous', 'past', 'jobs', 'roles', 'worked', 'timeline', 'history'],
        weight: 1.2,
        reply: () => ({
            text: 'Here is his experience, newest first:',
            bullets: experience.map(e => `${e.role}, ${e.company} (${e.period})`),
            links: [{ label: 'Experience timeline', to: '/experience' }, { label: 'Resume', href: profile.resume }],
        }),
    },
    {
        keys: ['wisconsin school of business', 'tuck', 'data scientist', 'sentiment', 'unionization', 'bert'],
        weight: 2,
        reply: () => {
            const e = experience.find(x => /business/i.test(x.company)) || experience[1];
            return { text: `${e.role} at ${e.company} (${e.period}).`, bullets: e.description.slice(0, 4), links: [{ label: 'Role details', to: `/experience/${e.slug}` }] };
        },
    },
    {
        keys: ['research assistant', 'agricultur', 'cals', 'crop', 'pest', 'yolo', 'resnet', 'sagemaker', 'computer vision', 'vision', 'image', 'object detection'],
        weight: 2,
        reply: () => {
            const e = experience.find(x => /agricultur/i.test(x.company)) || experience[2];
            return { text: `${e.role} at ${e.company} (${e.period}).`, bullets: e.description.slice(0, 4), links: [{ label: 'Role details', to: `/experience/${e.slug}` }] };
        },
    },
    {
        keys: ['project', 'projects', 'built', 'build', 'apps', 'app', 'made', 'portfolio work', 'side projects', 'shipped'],
        reply: () => ({
            text: 'His featured projects:',
            bullets: projects.map(p => `${p.title}: ${p.subtitle || p.description}${p.proofPoint ? ` (${p.proofPoint})` : ''}`),
            links: [{ label: 'All projects', to: '/projects' }, ...projects.filter(p => p.links.live).map(p => ({ label: p.liveLabel ? `${p.title}: ${p.liveLabel}` : `Open ${p.title}`, href: p.links.live }))],
            suggestions: ['What is Plus100?', 'Can he beat the stock market?'],
        }),
    },
    {
        keys: ['stock market', 'beat the market', 'market', 'trading', 'trade', 'trader', 'strategies', 'strategy', 'backtest', 'simons', 'medallion', 'leverage', 'drawdown', 'stat arb', 'statistical arbitrage', 'quant', 'momentum', 'survivorship', 'stocks', 'stock', 'returns', 'alpha', 'index fund', 's&p'],
        weight: 2,
        reply: () => ({
            text: "Right now he's testing whether one person can beat the stock market. Inspired by Jim Simons' Medallion fund, he backtested about 150 trading rules and variants, all after costs. Only two held up:",
            bullets: market?.results,
            links: [
                { label: 'Read the X thread', href: profile.marketThread },
                ...(market ? [{ label: 'Full write-up on this site', to: `/projects/${market.slug}` }] : []),
                { label: 'IterAI Trading, his trading practice app', href: 'https://algorithmic-trader.vercel.app' },
                { label: 'His stock-forecasting papers', to: '/publications' },
            ],
        }),
    },
    {
        keys: ['plus100', 'plus 100', 'football', 'soccer', 'basketball', 'nba', 'sports', 'sport', 'prediction', 'predictions', 'picks', 'pick', 'betting', 'bookmaker', 'odds', 'parlay', 'fantasy', 'premier league', 'match'],
        weight: 2,
        reply: () => ({
            text: "Plus100 is Nevin's sports predictions and analytics site. It covers football and basketball so far, with more sports planned: game predictions, the model's odds against the bookmakers, parlay checks, and fantasy expected points. He shares the picks as reels on Instagram and X.",
            bullets: plus100 ? [plus100.approach, ...(plus100.proofPoint ? [`Track record highlight: ${plus100.proofPoint}`] : [])] : undefined,
            links: [
                { label: 'Open Plus100', href: 'https://plus100.onrender.com' },
                ...(plus100?.links.github ? [{ label: 'Code on GitHub', href: plus100.links.github }] : []),
                { label: 'Picks on Instagram', href: profile.social.instagram },
            ],
        }),
    },
    {
        keys: ['automl', 'automl-ify', 'no-code', 'no code', 'hyperparameter'],
        weight: 3,
        reply: () => {
            const p = projects.find(x => /automl/i.test(x.slug))!;
            return { text: `${p.title}: ${p.description}`, bullets: p.results, links: [{ label: 'Case study', to: `/projects/${p.slug}` }, { label: 'GitHub', href: p.links.github }] };
        },
    },
    {
        keys: ['weather', 'mlops', 'mlflow', 'xgboost', 'drift'],
        weight: 2,
        reply: () => {
            const p = projects.find(x => /weather/i.test(x.slug))!;
            return {
                text: `${p.title}: ${p.description}`, bullets: p.results,
                links: [{ label: 'Case study', to: `/projects/${p.slug}` }, ...(p.links.live ? [{ label: 'Live app', href: p.links.live }] : []), { label: 'GitHub', href: p.links.github }],
            };
        },
    },
    {
        keys: ['github', 'repos', 'repositories', 'open source', 'code'],
        reply: () => {
            const langs = Object.entries(repos.reduce<Record<string, number>>((m, r) => (r.language ? { ...m, [r.language]: (m[r.language] || 0) + 1 } : m), {}))
                .sort((a, b) => b[1] - a[1]).slice(0, 3).map(([l, n]) => `${l} (${n})`).join(', ');
            return { text: `He has ${repos.length} public repositories on GitHub${langs ? `, mostly ${langs}` : ''}.`, links: [{ label: 'GitHub profile', href: profile.github }, { label: 'Browse on this site', to: '/projects' }] };
        },
    },
    {
        keys: ['skills', 'skill', 'stack', 'tech', 'technologies', 'tools', 'languages', 'python', 'pytorch', 'tensorflow', 'gcp', 'aws', 'vertex', 'kubernetes', 'docker', 'sql', 'c++', 'airflow'],
        weight: 1.5,
        reply: () => ({
            text: 'His toolkit:',
            bullets: skills.map(s => `${s.category}: ${s.skills.join(', ')}`),
            links: [{ label: 'About page', to: '/about' }],
        }),
    },
    {
        keys: ['certification', 'certifications', 'certified', 'cert', 'certs', 'google cloud certified', 'professional machine learning', 'architect', 'pca', 'data engineer'],
        weight: 2,
        reply: () => ({
            text: certifications.length ? `Yes, he holds ${certifications.length} Google Cloud certifications:` : "The site doesn't list certifications.",
            bullets: certifications.map(c => `${c.name} (${c.issuer})`),
        }),
    },
    {
        keys: ['education', 'degree', 'university', 'college', 'masters', 'master', 'study', 'studied', 'school', 'gpa', 'uw', 'madison', 'iiit', 'btech'],
        reply: () => ({
            text: 'Education:',
            bullets: education.map(e => `${e.degree}, ${e.school} (${e.period})${e.highlights?.length ? `: ${e.highlights.join(', ')}` : ''}`),
        }),
    },
    {
        keys: ['newsletter', 'iterai', 'iter ai', 'blog', 'writing', 'write', 'writes', 'articles', 'article', 'essays', 'posts', 'beehiiv', 'subscribe', 'latest post'],
        weight: 1.5,
        reply: () => ({
            text: `IterAI is his newsletter of essays on AI, cloud and finance. ${postCount} so far. The latest:`,
            links: [...articleLinks(articles.slice(0, 3)), { label: 'Subscribe on Beehiiv', href: profile.social.newsletter }],
        }),
    },
    {
        keys: ['f-1', 'f1', 'visa', 'international student', 'invest', 'investing', 'investment', 'tax', 'taxes', 'credit', 'credit card', 'credit score', 'money', 'finance', 'financial', '401k', '401', 'roth', 'ira', 'hsa', 'robinhood', 'budget'],
        weight: 1.5,
        reply: q => {
            const finance = articles.filter(a => a.tags.includes('Finance'));
            return {
                text: 'IterAI covers personal finance now and then, including a few guides he wrote as an F-1 student. These look most relevant (general education, not financial advice):',
                links: [...articleLinks(rankArticles(q, finance.length ? finance : articles)), { label: 'All IterAI posts', to: '/newsletter' }],
            };
        },
    },
    {
        keys: ['agent', 'agents', 'agentic', 'llm', 'llms', 'prompt', 'prompts', 'rag', 'machine learning', 'ml', 'ai', 'future-proof', 'career advice'],
        weight: 0.7,
        reply: q => ({
            text: 'He writes about AI from the engineering side. Related posts:',
            links: [...articleLinks(rankArticles(q, articles.filter(a => a.tags.includes('AI')))), { label: 'All IterAI posts', to: '/newsletter' }],
        }),
    },
    {
        keys: ['publication', 'publications', 'paper', 'papers', 'research', 'scholar', 'published', 'lstm', 'reinforcement'],
        weight: 2.5,
        reply: () => ({
            text: 'His research centres on stock price forecasting and trading with deep learning:',
            bullets: [...new Map(publications.map(p => [p.title.toLowerCase(), p.title])).values()],
            links: [{ label: 'Publications', to: '/publications' }],
        }),
    },
    {
        keys: ['video', 'videos', 'youtube', 'vlog', 'vlogs', 'travel', 'channel'],
        weight: 1.5,
        reply: () => ({
            text: 'He posts travel and life vlogs on YouTube. Recent ones:',
            links: [...videos.slice(0, 3).map(v => ({ label: v.title, href: v.link })), { label: 'YouTube channel', href: profile.social.youtube }],
        }),
    },
    {
        keys: ['contact', 'email', 'reach', 'hire', 'hiring', 'connect', 'message', 'talk', 'collaborate', 'collaboration', 'work with', 'get in touch', 'meeting', 'call', 'available', 'opportunit', 'open to', 'new role', 'looking for'],
        weight: 1.2,
        reply: () => ({
            text: `The best way to reach Nevin is email: ${profile.email}. He's also on LinkedIn and X.`,
            links: profile.social.calendly ? [...contactLinks, { label: 'Book 30 minutes', href: profile.social.calendly }] : contactLinks,
        }),
    },
    {
        keys: ['instagram', 'twitter', 'x', 'socials', 'social media', 'follow', 'linkedin', 'handle'],
        weight: 1.2,
        reply: () => ({
            text: 'You can find him here:',
            links: [
                { label: 'X @nevin_selby', href: profile.social.x },
                { label: 'Instagram @nevinselby', href: profile.social.instagram },
                { label: 'LinkedIn', href: profile.linkedin },
                { label: 'GitHub', href: profile.github },
                { label: 'YouTube', href: profile.social.youtube },
            ],
        }),
    },
    {
        keys: ['where', 'location', 'based', 'live', 'lives', 'city', 'chicago'],
        reply: () => ({ text: `He's based in ${profile.location}.` }),
    },
    {
        keys: ['resume', 'cv'],
        weight: 2,
        reply: () => ({ text: 'Here is his resume:', links: [{ label: 'Open resume', href: profile.resume }] }),
    },
    {
        keys: ['hobby', 'hobbies', 'fun', 'outside work', 'free time', 'interests', 'personal', 'weekend'],
        reply: () => ({
            text: 'Outside work he posts sports picks on Plus100, tests trading strategies to see if he can beat the stock market, writes IterAI, films travel vlogs for YouTube, and plays chess for fun.',
            links: [{ label: 'Challenge him on chess.com', href: profile.social.chess }, { label: 'Media', to: '/media' }, { label: 'About', to: '/about' }],
        }),
    },
    {
        keys: ['chess', 'chess.com', 'nenpassant', 'checkmate', 'blitz', 'play a game', 'challenge him', 'challenge you', 'challenge nevin'],
        weight: 3,
        reply: () => ({
            text: "He plays chess for fun, and he takes challenges. Find him on chess.com as NenPassant (yes, it's a pun on en passant).",
            links: [{ label: 'Challenge NenPassant on chess.com', href: profile.social.chess }],
        }),
    },
    {
        keys: ['this site', 'this website', 'website built', 'site built', 'how was this', 'react', 'vite'],
        weight: 1.5,
        reply: () => {
            const post = articles.find(a => /portfolio/i.test(a.title));
            return {
                text: 'This site is built with React, Tailwind and Vite, hosted on GitHub Pages. A nightly job pulls in his latest posts, videos and repos.',
                links: post ? [{ label: post.title, href: post.link }] : undefined,
            };
        },
    },
    {
        keys: ['thanks', 'thank you', 'thx', 'bye', 'cool', 'great', 'awesome'],
        weight: 0.5,
        reply: () => ({ text: 'Anytime. Anything else? I know a suspicious amount about Nevin.', suggestions: STARTER_QUESTIONS.slice(1, 4) }),
    },
];

// Everything on the site, for the fallback search.
const searchIndex: { label: string; text: string; link: AssistantLink }[] = [
    ...experience.map(e => ({ label: `${e.role} at ${e.company}`, text: `${e.role} ${e.company} ${e.description.join(' ')} ${e.highlights.join(' ')}`, link: { label: `${e.role} at ${e.company}`, to: `/experience/${e.slug}` } })),
    ...projects.map(p => ({ label: p.title, text: `${p.title} ${p.subtitle} ${p.description} ${p.problem} ${p.approach} ${p.results.join(' ')} ${p.techStack.join(' ')}`, link: { label: p.title, to: `/projects/${p.slug}` } })),
    ...articles.map(a => ({ label: a.title, text: `${a.title} ${a.summary} ${a.tags.join(' ')}`, link: { label: a.title, href: a.link } })),
    ...publications.map(p => ({ label: p.title, text: `${p.title} ${p.summary}`, link: { label: p.title, href: p.link } })),
    ...videos.map(v => ({ label: v.title, text: v.title, link: { label: v.title, href: v.link } })),
    ...curatedRepos.map(r => ({ label: r.title, text: `${r.title} ${r.description} ${r.language} ${r.categories.join(' ')}`, link: { label: `${r.title} on GitHub`, href: r.html_url } })),
];

export function answer(question: string): Reply {
    const q = normalize(question);
    if (!q) return { text: 'Ask me anything about Nevin.', suggestions: STARTER_QUESTIONS, source: 'none' };

    const egg = eggs.find(e => e.test.test(q));
    if (egg) return { ...egg.reply(), source: 'egg' };

    let best: { intent: Intent; score: number } | null = null;
    for (const intent of intents) {
        const hits = intent.keys.filter(k => has(q, k)).length;
        const score = hits * (intent.weight ?? 1);
        if (hits && (!best || score > best.score)) best = { intent, score };
    }
    if (best) return { ...best.intent.reply(q), source: 'intent' };

    const qt = tokens(q);
    const found = searchIndex.map(i => ({ i, s: overlap(qt, i.text) })).filter(x => x.s >= 1).sort((a, b) => b.s - a.s).slice(0, 3);
    if (found.length) return { text: "Here's what I found on the site that looks related:", links: found.map(f => f.i.link), source: 'search' };

    return {
        text: "That one isn't on the site, and I'd rather not make things up. Try one of these, or ask Nevin directly:",
        links: [{ label: `Email ${profile.email}`, href: `mailto:${profile.email}` }],
        suggestions: STARTER_QUESTIONS.slice(0, 4),
        source: 'none',
    };
}
