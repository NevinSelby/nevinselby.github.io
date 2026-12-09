import type { GithubRepo } from './types';

// Order here is the order of the filter chips on the Projects page.
export const CATEGORIES = ['AI/ML', 'Python', 'MLOps', 'Cloud', 'Finance', 'Web', 'Data', 'Sports'] as const;

const RULES: Record<string, RegExp> = {
    'AI/ML': /(^|[^a-z])(ai|ml|machine|learning|bert|nlp|predict\w*|recogni\w*|vision|opencv|recommend\w*|agents?|automl|neural|classif\w*)([^a-z]|$)/i,
    MLOps: /mlops|automl|mlflow|pipeline/i,
    Cloud: /cloud|aws|gcp|azure|docker|kubernetes|serverless/i,
    Data: /scrap\w*|crawl\w*|analysis|etl|dashboard|tracker/i,
    Sports: /football|soccer|basketball|nba|sports?|fantasy|plus100/i,
    Finance: /trad(e|er|ing)|stocks?|market|financ\w*|invest\w*/i,
};

// GitHub repos carry no curated tags, so infer them from language, name, description and topics.
export const repoCategories = (repo: GithubRepo): string[] => {
    const text = `${repo.name.replace(/[-_]/g, ' ')} ${repo.description} ${(repo.topics || []).join(' ')}`;
    const cats = new Set<string>();
    if (/python|jupyter/i.test(repo.language)) cats.add('Python');
    if (/typescript|javascript|html|css/i.test(repo.language) || /web ?app|website/i.test(text)) cats.add('Web');
    for (const [cat, re] of Object.entries(RULES)) if (re.test(text)) cats.add(cat);
    return CATEGORIES.filter(c => cats.has(c));
};
