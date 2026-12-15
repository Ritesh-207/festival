# Deploying Maharashtra Festivals with Grok

The site is static HTML/JS plus one serverless function, `api/chat.js`, which talks to xAI.
Your Grok API key lives only on the server as the `XAI_API_KEY` environment variable.
It is never in the browser code.

## 1. Get a Grok API key
1. Sign in at https://console.x.ai, open **API Keys**, and create a key (it starts with `xai-`).
2. Add credit or a billing method if the console asks for it.
3. Open **Models** in the console and note a model name you can use. The default in this project is
   `grok-4-fast-non-reasoning` (fast and cheap). Set `XAI_MODEL` to change it.

## 2. Put the project on GitHub
```bash
cd newfestival-main
git init
git add .
git commit -m "Festival site with Grok guide"
# create an empty repo on github.com, then:
git remote add origin https://github.com/<you>/maharashtra-festivals.git
git branch -M main
git push -u origin main
```
`.env` files are git-ignored, so the key is never pushed.

## 3. Deploy on Vercel (free plan is enough)
1. Go to https://vercel.com, sign in with GitHub and click **Add New, then Project**.
2. Import the repository. Leave **Framework Preset** as *Other*. No build command and no output
   directory are needed.
3. Before clicking Deploy, open **Environment Variables** and add:
   - `XAI_API_KEY` = your `xai-...` key
   - `XAI_MODEL` = optional, for example `grok-4-fast-non-reasoning`
4. Click **Deploy**. You get a URL like `https://maharashtra-festivals.vercel.app`.
5. Open the site and click the chat bubble. Ask something the guide doesn't know, such as
   "Which festival is best for a family trip with young kids?". The answer should end with
   "Answered by Grok".

Changed an environment variable later? Redeploy (Deployments, then the three dots, then Redeploy).

## Testing on your own computer first
```bash
npm i -g vercel
cp .env.example .env.local     # put your real key in .env.local
vercel dev                     # opens http://localhost:3000
```
Opening `index.html` directly (double-click) still works, but Grok stays off because `/api/chat`
only exists under `vercel dev` or on Vercel. The chatbot falls back to its built-in answers.

## How it behaves
- The built-in guide answers instantly from the site's own data. If it has no answer, the question goes
  to Grok. Under every other answer there is an **Ask Grok** button.
- If `/api/chat` is missing or has no key, Grok switches itself off and nothing breaks.
- Each visitor is limited to 20 questions per 10 minutes, and answers are capped at about 450 tokens,
  so a surprise bill is unlikely. Set a spending limit in the xAI console as well.

## Keeping Grok's knowledge current
Grok reads `api/knowledge.txt`, generated from `scripts/data/`. After you edit festival data or dates run:
```bash
node tools/build-knowledge.js
```
and commit the updated file. Festival dates in `scripts/data/festival-dates.js` are for 2027, so refresh them yearly.

## Other hosts
- **Netlify / Cloudflare Pages:** the function is written for Vercel's format (`req`, `res`). Move it to
  `netlify/functions/chat.js` or a Pages Function and keep the same fetch call to
  `https://api.x.ai/v1/chat/completions`. Everything else stays the same.
- **GitHub Pages / plain static hosting:** Grok cannot work there, because there is nowhere to hide the key.
  Never put the xAI key in `chatbot.js`.
