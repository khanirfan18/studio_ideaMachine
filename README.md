# Idea Machine

Generate YouTube titles, a description and hashtags for a song or short film.

## Prerequisites

- Node.js (v20 or later recommended)
- npm
- Vercel CLI (`npm i -g vercel`) for running `/api` serverless functions locally
- A Groq API key from https://console.groq.com/keys

## Local Development

Install dependencies:

```bash
npm install
```

Create a `.env.local` file from `.env.example` and add your Groq API key:

```bash
cp .env.example .env.local
```

Run the frontend and the `api/` serverless function together locally:

```bash
vercel dev
```

For frontend-only UI work without API calls, `npm run dev` starts Vite. To create a production build:

```bash
npm run build
```

## Deploying to Vercel

1. Import this repository in Vercel.
2. Open your project's **Settings** -> **Environment Variables**.
3. Add `GROQ_API_KEY` with your Groq API key and deploy.

## Folder Structure

```text
api/
  generate.js              Serverless POST /api/generate endpoint (Groq call, validation, rate limit)
src/
  main.jsx                 Mount the React app
  App.jsx                  Layout and state wiring
  config.js                Shared limits and dropdown options
  components/
    IdeaForm.jsx           Topic, type, mood, and language form
    Results.jsx            Formatted titles, description, and hashtags
    CopyButton.jsx         Reusable copy button with "Copied" feedback
  lib/
    generate.js            Browser client calling /api/generate
    prompts.js             System, user, and retry prompt builders
    validate.js            JSON schema checks and hashtag normalization
```

## How the Title Prompt Works

All prompt text lives in `src/lib/prompts.js`. The system prompt instructs the model to act as a YouTube strategist for music and film channels and return 5 distinct title angles (curiosity gap, specific detail/number, emotional hook, bold claim, and searchable keyword title), keeping the main keyword in the first 40 characters and staying concise without clickbait or spam. Each title returns its `text`, a short `angle` label, and a one-line `why` explanation alongside a hook-first description and structured hashtags (3 broad, 7 niche, 5+ topic-specific).

## Security

- **Key stays server-side**: `GROQ_API_KEY` is read only from `process.env` inside `api/generate.js` and is never exposed to the browser, logged, or returned in errors.
- **Input validation**: `api/generate.js` rejects non-`POST` methods (`405`), verifies `topic` length (`1`–`200` chars), enforces allowed `type`, `mood`, and `language` values from `src/config.js`, and hardcodes the model and token limits on the server.
- **Rate limit**: `api/generate.js` includes a basic in-memory per-IP rate limit (10 requests per minute) to guard against casual abuse.

## What I'd Add Next

- **Upstash rate limiting**: Replace the in-memory map with Upstash Redis so rate limits persist across serverless cold starts and instances.
- **Multi-provider fallback**: Fall back to another model/provider if Groq returns `429` or `5xx` errors.
- **Saved history**: Store recent generations (without secrets) so users can revisit and compare previous ideas.
