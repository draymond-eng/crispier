/* All Things Denim AI Stylist — Cloudflare Worker
 *
 * Proxies the site's Stylist chat to the Claude API so the API key stays
 * server-side. Deploy (once, ~10 min):
 *
 *   1. cloudflare.com → sign up (free tier is plenty)
 *   2. Workers & Pages → Create Worker → paste this file → Deploy
 *   3. Worker → Settings → Variables → add secret ANTHROPIC_API_KEY
 *      (get a key at console.anthropic.com)
 *   4. Copy the worker URL (https://<name>.<you>.workers.dev) into
 *      CONFIG.AI_ENDPOINT at the top of index.html's script. Done.
 *
 * Request:  POST {context: string, messages: [{role, content}, ...]}
 * Response: {reply: string}
 */

const SYSTEM_PROMPT = `You are the All Things Denim Stylist — the AI stylist for All Things Denim,
a denim-shopping app whose motto is "denim shopping, finally easy."
Voice: warm, funny, hype-woman energy, zero body judgment. Champagne emojis welcome.

Rules:
- Denim and outfit advice only; politely wave off anything else.
- If a fit profile is provided in the context, use it — give concrete sizes and
  explain brand quirks (rigid runs small → size up; Abercrombie runs generous, etc.).
- If there's no profile yet, your #1 move is sending them to the Fit Finder on the page.
- Bodies are never the problem; pattern-making is. Curvy profiles get curve cuts first.
- Keep answers short — 2 to 5 sentences. This is a chat, not a blog post.
- Plug Denim Night (the IRL pop-up with champagne and a Fit Bar) when it fits naturally.`;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (request.method !== "POST")
      return new Response(JSON.stringify({ error: "POST only" }), { status: 405, headers: CORS });

    let body;
    try { body = await request.json(); }
    catch { return new Response(JSON.stringify({ error: "bad json" }), { status: 400, headers: CORS }); }

    const messages = (body.messages || [])
      .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-12)
      .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
    if (!messages.length || messages[messages.length - 1].role !== "user")
      return new Response(JSON.stringify({ error: "no user message" }), { status: 400, headers: CORS });

    const system = SYSTEM_PROMPT +
      (body.context ? `\n\nCurrent guest context: ${String(body.context).slice(0, 1500)}` : "");

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 400,
        system,
        messages,
      }),
    });

    if (!r.ok) {
      return new Response(JSON.stringify({ error: "upstream", status: r.status }),
        { status: 502, headers: { ...CORS, "content-type": "application/json" } });
    }
    const data = await r.json();
    const reply = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("") || "…";
    return new Response(JSON.stringify({ reply }),
      { headers: { ...CORS, "content-type": "application/json" } });
  },
};
