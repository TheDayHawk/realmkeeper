import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { parseImageDataUrl, computeRewards } from './validation.js';
import { verifyChoreWithGuardian } from './geminiService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '25mb' }));

app.get('/api/health', (_req, res) => {
  const hasApiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  res.json({
    status: 'ok',
    service: 'realmkeeper-guardian-backend',
    aiMode: hasApiKey ? 'gemini_ai' : 'demo_mock',
    model: hasApiKey ? process.env.GEMINI_MODEL?.trim() || 'gemini-3.8-flash' : null,
  });
});

app.post('/api/verify-chore', async (req, res) => {
  try {
    const {
      questName,
      questDescription,
      difficulty = 'Easy',
      expectedOutcome,
      beforeImage,
      afterImage,
      withinTimeLimit = false,
    } = req.body || {};

    if (!questName || typeof questName !== 'string') {
      return res.status(400).json({ error: 'questName is required.' });
    }

    const beforeParsed = parseImageDataUrl(beforeImage);
    const afterParsed = parseImageDataUrl(afterImage);

    if (!beforeParsed || !afterParsed) {
      return res.status(400).json({
        error: 'Both beforeImage and afterImage must be valid base64 image data URLs.',
      });
    }

    const verification = await verifyChoreWithGuardian({
      questName,
      questDescription,
      difficulty,
      expectedOutcome,
      beforeParsed,
      afterParsed,
    });

    const rewards = computeRewards({
      difficulty,
      withinTimeLimit: Boolean(withinTimeLimit),
      verified: verification.verified,
    });

    return res.json({
      ...verification,
      rewards,
    });
  } catch (err) {
    console.error('Guardian verification error:', err);
    return res.status(500).json({
      error: 'The AI Guardian encountered a disturbance while inspecting your work.',
      details: err?.message || 'Unknown server error',
    });
  }
});

app.listen(PORT, () => {
  const hasApiKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  console.log(
    `[RealmKeeper Server] Listening on http://localhost:${PORT} (${
      hasApiKey ? 'Gemini AI Vision Active' : 'Demo Verification Mode - No GEMINI_API_KEY'
    })`
  );
});
