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
