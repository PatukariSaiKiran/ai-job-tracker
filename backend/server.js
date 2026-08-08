import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Lazily construct the client so the server can still boot (and /health work)
// even before OPENAI_API_KEY is configured.
let openai;
function getOpenAiClient() {
  if (!openai) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openai;
}

const SYSTEM_PROMPT = `You are a precise technical recruiter assistant. Given a job description and a candidate's skill list, extract the skills required by the job and compare them against the candidate's skills.

Respond with STRICT JSON only, matching this exact shape, no extra commentary:
{
  "requiredSkills": string[],   // every distinct skill/technology mentioned or implied as required in the JD
  "matchedSkills": string[],    // skills from requiredSkills that also appear (or are clearly implied) in the candidate's skill list
  "missingSkills": string[],    // skills from requiredSkills that are NOT covered by the candidate's skill list
  "fitSummary": string          // 2-3 honest, specific sentences on overall fit. Do not oversell. If the match is weak, say so plainly.
}`;

app.post('/api/analyze-jd', async (req, res) => {
  const { jobDescription, userSkills } = req.body ?? {};

  if (!jobDescription || typeof jobDescription !== 'string' || !jobDescription.trim()) {
    return res.status(400).json({ message: 'jobDescription is required.' });
  }
  if (!Array.isArray(userSkills)) {
    return res.status(400).json({ message: 'userSkills must be an array of strings.' });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ message: 'OPENAI_API_KEY is not set on the server. Add it to backend/.env.' });
  }

  try {
    const completion = await getOpenAiClient().chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `Candidate skills: ${userSkills.join(', ')}\n\nJob description:\n${jobDescription}`,
        },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? '{}';
    const parsed = JSON.parse(raw);

    res.json({
      requiredSkills: parsed.requiredSkills ?? [],
      matchedSkills: parsed.matchedSkills ?? [],
      missingSkills: parsed.missingSkills ?? [],
      fitSummary: parsed.fitSummary ?? '',
    });
  } catch (err) {
    console.error('analyze-jd error:', err);
    res.status(500).json({ message: 'Failed to analyze job description. Check server logs.' });
  }
});

app.get('/health', (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`AI Job Tracker backend listening on http://localhost:${PORT}`);
});
