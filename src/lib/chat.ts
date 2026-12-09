import { answer, type Reply } from './assistant';
import { ASSISTANT_URL } from './config';

export type Turn = { role: 'user' | 'model'; text: string };

const pause = (ms: number) => new Promise(r => setTimeout(r, ms));

/**
 * Answers a question. Easter eggs and the no-proxy case use the local engine; everything
 * else streams from Gemini through the Worker, with the local engine's links attached.
 * Any failure (offline, rate limited, quota used up) falls back to the local answer.
 */
export async function respond(question: string, history: Turn[], onText: (text: string) => void): Promise<Reply> {
    const local = answer(question);
    if (local.source === 'egg' || !ASSISTANT_URL) {
        await pause(450 + Math.random() * 300); // reads as a reply, not an instant swap
        return local;
    }

    try {
        const res = await fetch(`${ASSISTANT_URL}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question, history: history.slice(-6) }),
            signal: AbortSignal.timeout(20_000),
        });
        if (!res.ok || !res.body) throw new Error(`assistant ${res.status}`);

        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let text = '';
        for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            text += value;
            onText(clean(text));
        }
        if (!text.trim()) throw new Error('empty answer');
        return {
            text: clean(text),
            // Only attach links when the local engine is sure what the question was about.
            links: local.source === 'intent' ? local.links : undefined,
            suggestions: local.suggestions,
            source: 'intent',
        };
    } catch {
        return local;
    }
}

/** The model is told to write plain text; strip any markdown that slips through. */
const clean = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/^#+\s*/gm, '').replace(/^\* /gm, '- ');
