
import type { ContentData } from './types';
// @ts-ignore
import dynamicData from './dynamic.json';

const {
    videos,
    articles,
    publications,
    githubRepos,
    skills: dynamicSkills,
    projects: dynamicProjects,
    experience: dynamicExperience,
    education: dynamicEducation,
    certifications: dynamicCertifications,
    newsletterPostCount
} = dynamicData as any || {};

// Static data definition (merged from previous file state)
const staticData = {
    profile: {
        name: "Nevin John Selby",
        title: "AI Engineer in Chicago",
        oneLiner: "I build apps for problems that annoy me: ML infrastructure, sports predictions, and trying to beat the stock market.",
        bio: [
            "I'm an AI engineer at Zion Cloud Solutions in Chicago, a Google Cloud partner. Most of my week goes into Vertex AI pipelines, Gemini tools and RAG agents that clients run in production.",
            "Before that I did a master's in data science at UW–Madison. While there I worked as a data scientist for the Wisconsin School of Business and Tuck, and as a research assistant building computer vision models for growers. My undergrad was computer science at IIIT, and I've published papers on stock price forecasting and trading.",
            "Outside work I build apps for problems that annoy me. Plus100 is my sports prediction site: football and basketball so far, with more sports to come. Lately I've been testing trading strategies to see if I can beat the stock market, and I write about all of it in IterAI. I also make travel vlogs on YouTube, and play chess for fun. If you want a game, challenge me on chess.com: I'm NenPassant."
        ],
        location: "Chicago, IL",
        email: "nevinselby2001@gmail.com",
        phone: "+1 (608) 239-6451",
        website: "nevinselby.github.io",
        linkedin: "https://linkedin.com/in/nevinselby",
        github: "https://github.com/nevinselby",
        newsletterTagline: "AI Infrastructure, Reliability, and the Future of Intelligent Systems",
        marketThread: "https://x.com/nevin_selby/status/2130153723691204847",
        resume: "https://drive.google.com/file/d/1_qjyKLFq1ikr0IbLCwDZBr5Z0boTD7e1/view",
        social: {
            x: "https://x.com/nevin_selby",
            youtube: "https://youtube.com/@NevinSelby",
            instagram: "https://instagram.com/nevinselby",
            newsletter: "https://iterai.beehiiv.com/",
            calendly: "https://calendly.com/nevinselby2001/30min",
            chess: "https://www.chess.com/member/NenPassant"
        }
    },
    skills: [
        {
            category: "Languages",
            skills: ["Python", "C++", "SQL", "Bash"]
        },
        {
            category: "ML / Data",
            skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Vertex AI", "SageMaker", "MLflow"]
        },
        {
            category: "Cloud / DevOps",
            skills: ["GCP", "AWS", "Docker", "Kubernetes", "CI/CD", "Airflow"]
        }
    ],
    experience: [
        {
            role: "AI Engineer",
            company: "Zion Cloud Solutions",
            location: "Greater Chicago Area, IL",
            period: "Aug 2025 – Present",
            slug: "zion-cloud-solutions",
            description: [
                "At Zion Cloud Solutions, I lead the development of scalable AI infrastructure, bridging the gap between experimental data science and production-grade engineering. My work focuses on optimizing how Large Language Models (LLMs) and complex ML pipelines run in cloud environments.",
                "I engineered a robust deployment system using Vertex AI pipelines that reduced deployment latency by 35% while increasing team velocity by 40%. This involved rewriting legacy bash scripts into modular Python-based Airflow DAGs.",
                "A significant part of my role involves system optimization. I refactored the runtime architecture for Gemini-based applications, utilizing Cloud Functions and highly optimized container images to cut compute costs by 20% while maintaining 99.8% uptime.",
                "I also built RAG-powered agents that automated internal operations, reducing manual workload by 40%. This required designing a multi-agent orchestration layer that could contextually route queries to the correct knowledge base.",
                "Designed client workflows using Pub/Sub and Cloud Run, increasing API throughput by 25% overall."
            ],
            highlights: [
                "Vertex AI pipelines: deployment speed +40%, latency -35%",
                "Cloud Functions as runtime tools for Gemini LLM: 99.8% uptime",
                "Container runtime optimization: compute cost -20%",
                "RAG-powered agents: automation accuracy +30%, manual ops -40%"
            ]
        },
        {
            role: "Data Scientist",
            company: "Wisconsin School of Business & Tuck School of Business",
            location: "Madison, WI",
            period: "Sept 2024 – Aug 2025",
            slug: "wisconsin-school-of-business",
            description: [
                "As a Data Scientist for academic research, I applied NLP techniques to analyze large-scale social data, uncovering trends in labor markets and consumer behavior. The challenge was processing messy, unstructured text data into clean, analytical signals.",
                "I developed sentiment analysis models using GPT-3.5 to track public perception of unionization events, processing millions of tweets to detect a 12% shift in negative sentiment. This provided critical empirical evidence for the research team.",
                "To improve classification accuracy, I fine-tuned a BERT model on a domain-specific corpus, boosting precision by 18% over off-the-shelf models. I also optimized the inference pipeline, reducing cloud costs by 25% through batch processing.",
                "I also utilized CLIP for multimodal price prediction, correlating image aesthetics with product pricing, which improved prediction accuracy by 23%.",
                "Automated Python-SQL ETL workflows workflows reducing preprocessing time by 40% and increasing data reliability significantly."
            ],
            highlights: [
                "GPT-3.5 sentiment models: detected 12% negative sentiment increase after unionization events",
                "Fine-tuned BERT: precision +18%, inference cost -25%",
                "CLIP multimodal price prediction: accuracy +23%"
            ]
        },
        {
            role: "AI Research Assistant",
            company: "UW College of Agricultural & Life Sciences",
            location: "Madison, WI",
            period: "Sept 2024 – Mar 2025",
            slug: "uw-cals",
            description: [
                "Working at the intersection of AI and agriculture, I built computer vision systems to help growers monitor crop health and yield. The environment required models that were robust to varying lighting and weather conditions.",
                "I deployed a hybrid detection system combining ResNet50 for feature extraction and YOLOv8 for object detection, achieving a 25% increase in accuracy for pest detection.",
                "To handle the scarcity of labeled agricultural data, I implemented a semi-supervised learning pipeline using CLIP to auto-label images, reducing the manual labeling effort by 80%.",
                "I orchestrated these training pipelines on AWS SageMaker, optimizing instance usage to reduce compute overhead by 30%.",
                "Collaborated with growers translating model outputs into actionable insights improving agricultural efficiency."
            ],
            highlights: [
                "ResNet50 + YOLOv8: detection accuracy +25%, precision +15%",
                "CLIP semi-supervised auto-labeling: labeling effort -80%",
                "AWS SageMaker pipelines: compute overhead -30%"
            ]
        }
    ],
    projects: [
        {
            slug: "plus100",
            title: "Plus100",
            subtitle: "Sports predictions and analytics",
            period: "",
            description: "A sports predictions and analytics site, covering football and basketball so far with more sports planned: calibrated probabilities for any game, the model's odds against the bookmakers, parlay checks, and fantasy expected points. I share the picks as reels on Instagram and X.",
            problem: "Pick any two teams and get calibrated probabilities for every major market instead of gut-feel picks. For football that means clubs and national sides across 33 competitions.",
            approach: "The football model unifies 250k+ historical matches, computes Elo ratings and time-weighted attack and defence strengths, adds an xG layer from 570k shots, and blends them into a Dixon-Coles Poisson score matrix that derives every market. A walk-forward backtest checks it against bookmaker closing odds. Served with FastAPI.",
            results: [
                "Aug 30 picks reel went 3 for 3",
                "Football and basketball today, more sports planned",
                "Football model: 33 competitions, 250k+ historical matches",
                "Model odds shown side by side with the bookmakers"
            ],
            techStack: ["Python", "FastAPI", "Dixon-Coles", "Elo ratings", "xG"],
            categories: ["AI/ML", "Python", "Sports", "Web"],
            image: "projects/plus100.jpg",
            proofPoint: "Aug 30 picks reel: 3 for 3",
            links: {
                github: "https://github.com/NevinSelby/plus100",
                live: "https://plus100.onrender.com"
            }
        },
        {
            slug: "beating-the-market",
            title: "Beating the Market",
            subtitle: "150+ trading strategies, tested after costs",
            period: "2026",
            description: "Inspired by Jim Simons and Medallion, I backtested about 150 trading rules and variants, all after costs. Only two held up: stepping aside in long market falls, and leverage.",
            problem: "Jim Simons' Medallion fund made about 66% a year before fees. Could one person build a small version of that: rules that beat simply holding the index, after trading costs?",
            approach: "Tested statistical arbitrage, Kelly sizing, hidden market states, momentum, breakouts and stock-picking rules, about 150 rules and variants in all, each measured after costs against buy-and-hold.",
            results: [
                "Stepping aside in long falls: 9.6% a year since 2000 vs 8.0% for buy-and-hold, with a worst drop of 37% instead of 55%",
                "A leveraged index: 16.7% a year since 2012 vs 14.6% for buy-and-hold. More return, but only by taking more risk",
                "Stock picking failed: five rules made 5‑7% a year while the index made 16.5%",
                "A Simons-style statistical arbitrage copy lost 0.6% a year across 4,835 trades",
                "Caught survivorship bias in the model: 14.3% a year, vs 25.4% for just holding the same 42 stocks"
            ],
            techStack: ["Backtesting", "Statistical arbitrage", "Kelly sizing", "Hidden market states", "Momentum"],
            categories: ["Finance", "Data"],
            image: "projects/beating-the-market.jpg",
            proofPoint: "2 of 150+ strategies held up",
            liveLabel: "Read the X thread",
            links: {
                github: "",
                live: "https://x.com/nevin_selby/status/2130153723691204847"
            }
        },
        {
            slug: "automl-ify",
            title: "AutoML-ify",
            subtitle: "No-code AutoML for tabular data",
            period: "Jun 2024 – Feb 2025",
            description: "Upload a CSV and it runs the EDA, tries 10+ classification and regression models, tunes them and charts the results. It cut a new project's setup from about 4 hours to 30 minutes.",
            problem: "Every new ML project started with the same few hours of boilerplate: exploring the data, trying a handful of models, tuning them. I wanted that first pass done for me.",
            approach: "A no-code app that profiles the data, trains 10+ scikit-learn classifiers or regressors, tunes each with RandomizedSearchCV and plots the comparison with Plotly.",
            results: [
                "No-code AutoML: setup time from 4h → 30m",
                "Baseline validation AUC +8% avg"
            ],
            techStack: ["Python", "Scikit-learn", "Plotly", "RandomizedSearchCV"],
            categories: ["AI/ML", "Python", "MLOps", "Web"],
            // No screenshot yet: the Streamlit demo currently fails to start (ModuleNotFoundError), so the card shows a placeholder.
            links: {
                github: "https://github.com/NevinSelby/AutoML-ify",
                live: "" // https://automlops.streamlit.app/ is down; restore once the app is fixed
            }
        },
        {
            slug: "mlops-weather-prediction",
            title: "MLOps Weather Prediction",
            subtitle: "A forecast service that retrains itself",
            period: "Dec 2023 – Jun 2024",
            description: "An XGBoost weather forecasting service with MLflow watching for drift and retraining when accuracy slips. Mean error is about 2°C and it handles 1,000+ requests an hour.",
            problem: "Weather models go stale as the seasons change. I wanted to practise the unglamorous half of ML: keeping a model accurate after it ships.",
            approach: "An XGBoost model served as a microservice, with an MLflow workflow that tracks error over time, detects concept drift and retrains automatically.",
            results: [
                "XGBoost microservice; MAE ~2°C; 1,000 req/hour",
                "MLflow retraining workflow w/ concept drift; error drift -20% over 6 months"
            ],
            techStack: ["XGBoost", "MLflow", "Docker", "Python"],
            categories: ["AI/ML", "Python", "MLOps", "Cloud"],
            image: "projects/mlops-weather.jpg",
            links: {
                github: "https://github.com/NevinSelby/MLOps-WeatherApp",
                live: "https://mlops-weatherapp.streamlit.app/"
            }
        }
    ],
    publications: [
        {
            title: "An efficient stock price prediction mechanism using multivariate sequential LSTM autoencoder",
            summary: "N Selby, A Taparia. 2023",
            link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h7tbBssAAAAJ&citation_for_view=h7tbBssAAAAJ:u5HHmVD_uO8C"
        },
        {
            title: "An Efficient Stock Price Prediction Mechanism Using Multivariate Sequential LSTM Autoencoder",
            summary: "G RML, N Selby, A Taparia. 2023",
            link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h7tbBssAAAAJ&citation_for_view=h7tbBssAAAAJ:d1gkVwhDpl0C"
        },
        {
            title: "Multi-sequential Neural Network Models for Stock Price Forecasting",
            summary: "JV Sheba Elizabeth Thomas, Rubell Marion Lincy George, Aditya Taparia. 2023",
            link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h7tbBssAAAAJ&citation_for_view=h7tbBssAAAAJ:9yKSN-GCB0IC"
        },
        {
            title: "Advantage Actor-Critic Reinforcement Learning with Technical Indicators for Stock Trading Decisions",
            summary: "S Sagar, V Narayanan, D Binu, N Selby, SE Thomas. 2023",
            link: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=h7tbBssAAAAJ&citation_for_view=h7tbBssAAAAJ:u-x6o8ySG0sC"
        }
    ],
    articles: [
        {
            title: "Understanding 401(k), IRA, Roth IRA, Regular Investing, and HSA in Plain Language",
            date: "Jan 14, 2026",
            summary: "This guide walks through five common buckets in simple terms: 401(k), traditional IRA, Roth IRA, regular taxable investing, and HSA.",
            tags: ["Finance"],
            link: "https://iterai.beehiiv.com/p/understanding-401-k-ira-roth-ira-regular-investing-and-hsa-in-plain-language"
        },
        {
            title: "“Sleep at Night” Investing: Designing a Plan You Can Emotionally Handle",
            date: "Jan 7, 2026",
            summary: "Designing a plan you can emotionally handle so you don't panic sell when the market drops.",
            tags: ["Finance", "Psychology"],
            link: "https://iterai.beehiiv.com/p/sleep-at-night-investing-designing-a-plan-you-can-emotionally-handle"
        },
        {
            title: "Before You Use AI to Invest, Learn the Basics of Investing",
            date: "Dec 31, 2025",
            summary: "Why fundamental knowledge is crucial even when using advanced AI tools for financial decisions.",
            tags: ["Finance", "AI"],
            link: "https://iterai.beehiiv.com/p/before-you-use-ai-to-invest-learn-the-basics-of-investing"
        },
        {
            title: "Agents vs Traditional Automation in Finance",
            date: "Dec 24, 2025",
            summary: "It is about understanding where simple rules are enough and where real context and judgment start to matter.",
            tags: ["AI", "Finance"],
            link: "https://iterai.beehiiv.com/p/agents-vs-traditional-automation-in-finance"
        },
        {
            title: "Crafting Clear Prompts",
            date: "Dec 17, 2025",
            summary: "A Practical Guide to Getting Better Answers from AI.",
            tags: ["AI"],
            link: "https://iterai.beehiiv.com/p/crafting-clear-prompts"
        },
        {
            title: "Designing Guardrails for AI Financial Advice",
            date: "Dec 10, 2025",
            summary: "How to Let Agents Help With Money Without Letting Them Run Wild.",
            tags: ["AI", "Finance"],
            link: "https://iterai.beehiiv.com/p/designing-guardrails-for-ai-financial-advice"
        },
        {
            title: "Practical Financial Planning",
            date: "Dec 3, 2025",
            summary: "Detailed Steps You Can Actually Follow. The goal is to show you exactly what to do, how to do it, and why each step matters.",
            tags: ["Finance"],
            link: "https://iterai.beehiiv.com/p/practical-financial-planning"
        }
    ],
    certifications: [
        { name: "Professional Machine Learning Engineer", issuer: "Google Cloud", date: "", link: "" },
        { name: "Professional Cloud Architect", issuer: "Google Cloud", date: "", link: "" },
        { name: "Professional Data Engineer", issuer: "Google Cloud", date: "", link: "" },
        { name: "Associate Cloud Engineer", issuer: "Google Cloud", date: "", link: "" }
    ],
    education: [
        {
            school: "University of Wisconsin-Madison",
            degree: "Master of Science in Data Science",
            period: "2024 – 2025",
            location: "Madison, WI",
            highlights: ["Focus on ML Infrastructure and Cloud Systems"]
        }
    ]
};



// Projects that aren't on the resume: always taken from static data, and listed first.
const STATIC_ONLY = ['plus100', 'beating-the-market'];

export const data: ContentData = {
    ...staticData,
    videos: videos || [],
    articles: articles || [],
    publications: (publications && publications.length > 0) ? publications : staticData.publications,
    githubRepos: githubRepos || [],
    skills: dynamicSkills?.length > 0 ? dynamicSkills : staticData.skills,
    projects: [
        ...staticData.projects.filter(sp => STATIC_ONLY.includes(sp.slug)),
        ...(dynamicProjects?.length > 0 ? dynamicProjects : staticData.projects.filter(sp => !STATIC_ONLY.includes(sp.slug))).map((dp: any) => {
            const staticP = staticData.projects.find(sp => !STATIC_ONLY.includes(sp.slug) && (
                sp.slug === dp.slug ||
                dp.slug.startsWith(sp.slug) ||
                sp.title.toLowerCase().includes(dp.title.toLowerCase()) ||
                dp.title.toLowerCase().includes(sp.title.toLowerCase())
            ));
            // The resume extractor sometimes returns a bare "https://github.com"; prefer the real repo URL.
            const github = dp.links?.github && dp.links.github !== 'https://github.com' ? dp.links.github : staticP?.links?.github || "";
            return {
                ...dp,
                title: staticP?.title || dp.title,
                // Hand-written copy reads better than resume bullets; the resume still supplies the results.
                subtitle: staticP?.subtitle || dp.subtitle || "",
                description: staticP?.description || dp.description,
                problem: staticP?.problem || dp.problem,
                approach: staticP?.approach || dp.approach,
                image: dp.image || staticP?.image,
                categories: staticP?.categories || [],
                links: { github, live: dp.links?.live || staticP?.links?.live || "" }
            };
        })
    ],
    experience: dynamicExperience?.length > 0 ? dynamicExperience : staticData.experience,
    education: dynamicEducation?.length > 0 ? dynamicEducation : staticData.education,
    // Static list first, then anything new the resume sync finds, de-duplicated by name.
    certifications: [...staticData.certifications, ...(dynamicCertifications || [])].filter(
        (c, i, all) => all.findIndex(x => x.name.toLowerCase() === c.name.toLowerCase()) === i
    ),
    newsletterPostCount: newsletterPostCount || 0
};
