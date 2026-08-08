# AI Job Tracker

A small full-stack project: an Angular app to track your job applications, plus an AI-powered feature that
analyzes a pasted job description against your skill list and returns a structured match/gap report.

Built with:
- **Frontend:** Angular 22 (standalone components, signals, `HttpClient`)
- **Backend:** Node.js + Express, calling the OpenAI API with structured JSON output

## Project structure

```
ai-job-tracker/
├── frontend/     Angular app (application tracker + AI JD analyzer)
└── backend/      Express API with /api/analyze-jd endpoint
```

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-...
PORT=3000
```

Get a key from https://platform.openai.com/api-keys (pay-as-you-go; `gpt-4o-mini` is cheap — a single
JD analysis costs a fraction of a cent). If you'd rather use Gemini or Claude instead of OpenAI, swap the
`openai` package and the client call in `backend/server.js` — the rest of the endpoint (validation,
response shape) stays the same.

Run the backend:

```bash
npm start
```

You should see: `AI Job Tracker backend listening on http://localhost:3000`

Health check: open http://localhost:3000/health in a browser — you should see `{"ok":true}`.

## 2. Frontend setup

In a **second terminal**:

```bash
cd frontend
npm install
npm start
```

This runs `ng serve` and opens the app at http://localhost:4200.

## 3. Using it

- **Applications tab:** add companies/roles you've applied to, track status (saved / applied / interview /
  offer / rejected). Stored in your browser's localStorage — no backend needed for this part.
- **AI JD Analyzer tab:** edit your skill list (comma-separated), paste a job description, click
  "Analyze Job Description." This calls the backend, which prompts the LLM for a structured JSON response:
  required skills, which ones you match, which ones you're missing, and an honest fit summary.

## Notes for extending this

- The backend currently has no database — applications live in the browser only. A natural next step is
  adding a small SQLite/MongoDB store and a couple of CRUD endpoints, moving persistence server-side.
- The LLM prompt lives in `backend/server.js` (`SYSTEM_PROMPT`) — this is the actual "prompt engineering"
  part worth iterating on and can be a good talking point in interviews: how you shaped the prompt to get
  reliable structured JSON back instead of freeform text.
- No auth — this is a personal single-user tool, not meant to be deployed publicly as-is.
