// Relative imports only: vite.config.ts imports this file at build time to write
// assistant-context.json, the only thing the Gemini proxy is allowed to read.
import { data } from '../content/data';
import { curatedRepos } from '../content/repos';

const SITE = 'https://nevinselby.github.io/#';

/** Everything on the site as plain text, for the model to answer from. No phone number. */
export function buildSiteContext(): string {
    const { profile, experience, education, projects, skills, publications } = data;
    const certs = data.certifications || [];
    const articles = data.articles || [];
    const videos = data.videos || [];
    const lines: string[] = [];
    const section = (title: string) => lines.push('', `## ${title}`);

    section('Profile');
    lines.push(
        `Name: ${profile.name} (also Nevin Selby). ${profile.title}. Based in ${profile.location}.`,
        `Tagline: ${profile.oneLiner}`,
        "Bio, in Nevin's own words:",
        ...profile.bio,
        `Email: ${profile.email}. LinkedIn: ${profile.linkedin}. GitHub: ${profile.github}. X: ${profile.social.x}. Instagram: ${profile.social.instagram}. YouTube: ${profile.social.youtube}.`,
        `Plays chess for fun and takes challenges on chess.com as NenPassant: ${profile.social.chess}`,
        `Resume: ${profile.resume}. Newsletter (IterAI): ${profile.social.newsletter}, tagline "${profile.newsletterTagline}", ${data.newsletterPostCount || articles.length} posts.`,
        profile.social.calendly ? `Book a call: ${profile.social.calendly}` : '',
    );

    section('Experience');
    for (const e of experience) {
        lines.push(`### ${e.role}, ${e.company} (${e.period}, ${e.location}) ${SITE}/experience/${e.slug}`, ...e.description.map(d => `- ${d}`));
    }

    section('Education');
    for (const e of education) lines.push(`- ${e.degree}, ${e.school} (${e.period})${e.highlights?.length ? `. ${e.highlights.join('; ')}` : ''}`);

    section('Certifications');
    for (const c of certs) lines.push(`- ${c.name} (${c.issuer})`);

    section('Skills');
    for (const s of skills) lines.push(`- ${s.category}: ${s.skills.join(', ')}`);

    section('Featured projects');
    for (const p of projects) {
        lines.push(
            `### ${p.title}: ${p.subtitle} ${SITE}/projects/${p.slug}`,
            p.description,
            p.problem ? `Problem: ${p.problem}` : '',
            p.approach ? `Approach: ${p.approach}` : '',
            ...p.results.map(r => `- ${r}`),
            `Tools: ${p.techStack.join(', ')}.`,
            [p.links.live && `Live: ${p.links.live}`, p.links.github && `Code: ${p.links.github}`].filter(Boolean).join('. '),
        );
    }

    section('Smaller projects on GitHub');
    for (const r of curatedRepos) lines.push(`- ${r.title}: ${r.description || 'no description'} (${r.html_url}${r.live ? `, live: ${r.live}` : ''})`);

    section('Research publications');
    for (const p of publications) lines.push(`- ${p.title}. ${p.summary} ${p.link}`);

    section('IterAI newsletter posts (newest first)');
    for (const a of articles) lines.push(`- ${a.date}: ${a.title}. ${a.summary} ${a.link}`);

    section('YouTube videos (travel vlogs)');
    for (const v of videos) lines.push(`- ${v.date}: ${v.title} ${v.link}`);

    return lines.filter(l => l !== '').join('\n').trim();
}
