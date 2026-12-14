import { GoogleGenAI } from '@google/genai';
import { validateVerificationResult } from './validation.js';

const GUARDIAN_PROMPT = `You are the AI Guardian of Aetheria. Your responsibility is to objectively evaluate whether a user has completed a real-world chore.

You will receive:
- A chore name and description.
- Difficulty level.
- The expected outcome.
- Image 1: The BEFORE photograph.
- Image 2: The AFTER photograph.

Compare both images carefully.

Evaluate:
1. Whether both images show the same location or object.
2. Whether visible improvement has occurred.
3. Whether the requested chore appears to have been completed.
4. Whether the images are sufficiently clear to make a judgment.

Return ONLY a valid JSON object matching this exact structure:
{
  "same_area": true,
  "completion_status": "completed",
  "score": 90,
  "improvements": [
    "The visible clutter has been removed",
    "Objects are better organized"
  ],
  "feedback": "Excellent work, Realmkeeper!",
  "reason": "The after photograph shows substantial improvement."
}

Possible completion_status values:
- "completed"
- "partially_completed"
- "not_completed"
- "insufficient_evidence"

Rules:
- Do not invent improvements that are not visible in the photographs.
- If the photographs show different areas, are identical, or the evidence is insufficient/blurry/unrelated, set completion_status to "insufficient_evidence" or "not_completed" rather than approving the mission.
- Be objective and avoid giving high scores simply to encourage the user.`;

function simpleDeterministicHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Clearly labelled deterministic demo verification when GEMINI_API_KEY is not set.
 */
function runDemoVerification({ questName, expectedOutcome, beforeParsed, afterParsed }) {
  // If exact same image data is submitted, deterministically reject
  if (beforeParsed.data === afterParsed.data) {
    const validated = validateVerificationResult({
      same_area: true,
      completion_status: 'not_completed',
      score: 15,
      improvements: [],
      feedback: 'The Guardian sees no change between your before and after scrolls.',
      reason: 'Both photographs are identical. Complete the chore and capture a new after photograph.',
    });
    return {
      ...validated,
      mode: 'demo_mock',
      isDemo: true,
      demoNotice: 'DEMO VERIFICATION MODE (No GEMINI_API_KEY configured). Deterministic mock response.',
    };
  }

  // Tiny payload check (< 800 bytes base64) -> insufficient evidence
  if (beforeParsed.data.length < 800 || afterParsed.data.length < 800) {
    const validated = validateVerificationResult({
      same_area: false,
      completion_status: 'insufficient_evidence',
      score: 25,
      improvements: [],
      feedback: 'The mists obscure your vision, Realmkeeper.',
      reason: 'One or both images are too small or unclear to verify completion.',
    });
    return {
      ...validated,
      mode: 'demo_mock',
      isDemo: true,
      demoNotice: 'DEMO VERIFICATION MODE (No GEMINI_API_KEY configured). Deterministic mock response.',
    };
  }

  const seed = simpleDeterministicHash(
    `${questName}:${beforeParsed.data.slice(0, 64)}:${afterParsed.data.slice(0, 64)}`
  );
  const score = 84 + (seed % 14); // 84..97

  const validated = validateVerificationResult({
    same_area: true,
    completion_status: 'completed',
    score,
    improvements: [
      `Visible progress achieved for "${questName}"`,
      expectedOutcome || 'The area appears tidier and restored compared to the before state',
    ],
    feedback: 'The Guardian acknowledges your effort, Realmkeeper! The corruption recedes.',
    reason: 'Demo mode deterministic evaluation: distinct before and after photographs were provided.',
  });

  return {
    ...validated,
    mode: 'demo_mock',
    isDemo: true,
    demoNotice: 'DEMO VERIFICATION MODE (No GEMINI_API_KEY configured). Deterministic mock response.',
  };
}

/**
 * Evaluates before/after chore images using Google Gemini Vision API,
 * or falls back to clearly labelled deterministic demo mode if GEMINI_API_KEY is absent.
 */
export async function verifyChoreWithGuardian({
  questName,
  questDescription,
  difficulty,
  expectedOutcome,
  beforeParsed,
  afterParsed,
}) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return runDemoVerification({
      questName,
      expectedOutcome,
      beforeParsed,
      afterParsed,
    });
  }

  const primaryModel = process.env.GEMINI_MODEL?.trim() || 'gemini-3.8-flash';
  const candidateModels = Array.from(
    new Set([primaryModel, 'gemini-3.8-flash', 'gemini-3.5-flash-lite'])
  );
  const ai = new GoogleGenAI({ apiKey });

  const contextText = [
    GUARDIAN_PROMPT,
    '',
    `Chore Name: ${questName}`,
    `Chore Description: ${questDescription || 'N/A'}`,
    `Difficulty: ${difficulty || 'Easy'}`,
    `Expected Outcome: ${expectedOutcome || 'The area or task should be visibly completed and improved.'}`,
  ].join('\n');

  let response = null;
  let usedModel = primaryModel;
  let lastError = null;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    for (const model of candidateModels) {
      try {
        response = await ai.models.generateContent({
          model,
          contents: [
            {
              role: 'user',
              parts: [
                { text: contextText },
                { text: 'BEFORE PHOTOGRAPH:' },
                {
                  inlineData: {
                    mimeType: beforeParsed.mimeType,
                    data: beforeParsed.data,
                  },
                },
                { text: 'AFTER PHOTOGRAPH:' },
                {
                  inlineData: {
                    mimeType: afterParsed.mimeType,
                    data: afterParsed.data,
                  },
                },
              ],
            },
          ],
          config: {
            responseMimeType: 'application/json',
            temperature: 0.2,
          },
        });
        usedModel = model;
        break;
      } catch (err) {
        lastError = err;
        const msg = String(err?.message || '');
        const isRetryableModelErr =
          msg.includes('503') || msg.includes('404') || msg.includes('429') || msg.includes('UNAVAILABLE');
        if (!isRetryableModelErr) {
          throw err;
        }
      }
    }
    if (response) break;
    await new Promise((r) => setTimeout(r, 1200));
  }

  if (!response) {
    throw lastError || new Error('All Gemini models failed to respond');
  }

  const text = response.text;
  if (!text) {
    throw new Error('Empty response from Gemini Vision API');
  }

  let parsedJson;
  try {
    parsedJson = JSON.parse(text);
  } catch {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Gemini response was not valid JSON');
    }
    parsedJson = JSON.parse(jsonMatch[0]);
  }

  const validated = validateVerificationResult(parsedJson);

  return {
    ...validated,
    mode: 'gemini_ai',
    isDemo: false,
    model: usedModel,
  };
}
