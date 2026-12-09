import { DEPLOYED_ASSISTANT_URL } from './assistantUrl';

/**
 * URL of the assistant proxy (the Cloudflare Worker in /worker). Public, not a secret:
 * the Gemini key lives only in the Worker. Empty means the chat uses the local engine alone.
 * VITE_ASSISTANT_URL (env) overrides the URL that worker/setup.sh saved.
 */
export const ASSISTANT_URL: string = (import.meta.env.VITE_ASSISTANT_URL || DEPLOYED_ASSISTANT_URL).replace(/\/$/, '');
