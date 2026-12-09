import { data } from './data';
import { repoCategories } from './categories';
import type { GithubRepo } from './types';

type RepoNote = { title?: string; description?: string; categories?: string[]; live?: string; hidden?: boolean; keys?: string[] };

/*
 * Hand-written notes for the GitHub list, taken from each repo's README.
 * `hidden` drops boilerplate, undocumented or superseded repos from the site
 * (they stay public on GitHub). Repos not listed here show as GitHub describes them.
 */
const NOTES: Record<string, RepoNote> = {
    'ai-ladder': {
        keys: ['ai ladder', 'ladder', 'forward deployed'],
        title: 'AI Ladder',
        description: 'A daily practice app for forward deployed engineers, solutions architects and AI engineers: short sessions, spaced repetition and streaks, focused on methodology over recall. GCP-first.',
        categories: ['Cloud', 'Web'],
    },
    AlgorithmicTrader: {
        keys: ['iterai trading', 'algorithmic trader', 'trading platform', 'trading app'],
        title: 'IterAI Trading',
        description: 'A web platform for learning and practising trading: live market data, 10+ technical indicators (RSI, MACD, Bollinger Bands), strategy backtesting and LSTM price predictions.',
        categories: ['Finance', 'AI/ML', 'Web'],
        live: 'https://algorithmic-trader.vercel.app',
    },
    'AI-Powered-Git-Activity-Monitor': {
        keys: ['git activity', 'github monitor', 'activity monitor', 'github events'],
        title: 'AI-Powered Git Activity Monitor',
        description: "Watches GitHub's global events stream in real time, flags suspicious patterns like failed workflows, force pushes to main and bursts of issues, and streams AI summaries to a live dashboard.",
        categories: ['AI/ML', 'Data', 'Web'],
    },
    JobCrawler: {
        keys: ['job crawler', 'crawler', 'linkedin jobs'],
        title: 'Job Crawler',
        description: 'Crawls LinkedIn job listings and matches them to a profile with TF-IDF.',
        categories: ['Python', 'Data'],
    },
    'Etsy-Web-App': {
        keys: ['etsy', 'art price'],
        title: 'Etsy Art Price Predictor',
        description: 'Upload an artwork image and its details to get a price estimate from a ResNet + CLIP model and a predicted number of days until it sells.',
        categories: ['AI/ML', 'Python', 'Web'],
        live: 'https://etsy-web-app.streamlit.app/',
    },
    'WhatsApp-Chat-Analysis': {
        keys: ['whatsapp'],
        title: 'WhatsApp Chat Analysis',
        description: 'Upload an exported WhatsApp chat to see who talks most, when the group is most active, top emojis and per-person stats.',
        categories: ['Python', 'Data'],
    },
    Fetch_ML_Apprentice_Task: {
        keys: ['starbucks', 'multi-task', 'multitask'],
        title: 'Starbucks Reviews Multi-Task Model',
        description: 'A BERT model with shared layers and two heads that classifies what a Starbucks review is about (food, service…) and its sentiment at the same time.',
        categories: ['AI/ML', 'Python'],
    },
    'Invisibility-Cloak': {
        keys: ['invisibility', 'cloak'],
        title: 'Invisibility Cloak',
        description: 'A real-time "invisibility cloak" built with OpenCV colour detection and segmentation.',
        categories: ['AI/ML', 'Python'],
    },
    'Are-you-a-heart-patient': {
        keys: ['heart'],
        title: 'Heart Disease Risk Checker',
        description: 'A Streamlit form backed by a support vector classifier trained on a Kaggle dataset, over 86% accurate.',
        categories: ['AI/ML', 'Python'],
    },
    Ad_Scraper: {
        keys: ['ad scraper', 'ads'],
        title: 'Ad Scraper',
        description: 'Scrapes ads from websites and identifies their content and logos with OpenCV.',
        categories: ['Python', 'Data'],
    },
    // Not shown on the site:
    AutoML: { hidden: true },                      // early version of AutoML-ify
    Fetch_Task: { hidden: true },                  // undocumented take-home task
    Planogram: { hidden: true },                   // README is create-react-app boilerplate
    'E-Voting-Using-Blockchain': { hidden: true }, // README is Hardhat boilerplate
    GEMWebsiteScraper: { hidden: true },           // no README
    HandwrittenDigitRecognition: { hidden: true }, // 2021 beginner notebook
    'Predict-Score-of-a-student': { hidden: true },// 2020 beginner notebook
};

export type CuratedRepo = GithubRepo & { title: string; categories: string[]; live?: string; keys: string[] };

const featuredRepoUrls = new Set(data.projects.map(p => p.links.github.toLowerCase()).filter(Boolean));

const prettify = (name: string) => name.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');

/** Public repos worth showing, minus the featured projects, with curated titles and descriptions. */
export const curatedRepos: CuratedRepo[] = (data.githubRepos || [])
    .filter(r => !featuredRepoUrls.has(r.html_url.toLowerCase()) && !NOTES[r.name]?.hidden)
    .map(r => {
        const note = NOTES[r.name] || {};
        const repo = { ...r, description: note.description || r.description };
        return { ...repo, title: note.title || prettify(r.name), categories: note.categories || repoCategories(repo), live: note.live, keys: note.keys || [] };
    });
