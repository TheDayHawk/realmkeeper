const VALID_STATUSES = new Set([
  'completed',
  'partially_completed',
  'not_completed',
  'insufficient_evidence',
]);

const REWARD_TABLE = {
  Easy: { xp: 50, coins: 10, bossDamage: 10, bonusXp: 15, bonusCoins: 5 },
  Medium: { xp: 100, coins: 20, bossDamage: 20, bonusXp: 25, bonusCoins: 5 },
  Hard: { xp: 150, coins: 30, bossDamage: 35, bonusXp: 40, bonusCoins: 10 },
};

/**
 * Parses a base64 data URL into { mimeType, data }.
 */
export function parseImageDataUrl(dataUrl) {
  if (typeof dataUrl !== 'string') return null;
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/);
  if (!match) return null;
  return {
    mimeType: match[1],
    data: match[2].replace(/\s+/g, ''),
  };
}

/**
 * Validates and normalizes the AI Guardian JSON response.
 */
export function validateVerificationResult(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid verification payload from AI');
  }

  const sameArea = Boolean(raw.same_area);
  const status = VALID_STATUSES.has(raw.completion_status)
    ? raw.completion_status
    : 'insufficient_evidence';

  let score = Number(raw.score);
  if (!Number.isFinite(score)) score = 0;
  score = Math.max(0, Math.min(100, Math.round(score)));

  const improvements = Array.isArray(raw.improvements)
    ? raw.improvements.filter((item) => typeof item === 'string' && item.trim().length > 0).slice(0, 6)
    : [];

  const feedback =
    typeof raw.feedback === 'string' && raw.feedback.trim().length > 0
      ? raw.feedback.trim()
      : 'The Guardian has spoken.';

  const reason =
    typeof raw.reason === 'string' && raw.reason.trim().length > 0
      ? raw.reason.trim()
      : 'Evaluation completed.';

  // Strict approval rule: must be both 'completed' AND 'same_area === true'
  const verified = status === 'completed' && sameArea === true;

  return {
    same_area: sameArea,
    completion_status: verified ? 'completed' : status === 'completed' && !sameArea ? 'insufficient_evidence' : status,
    score: verified ? score : Math.min(score, 65),
    improvements,
    feedback,
    reason:
      status === 'completed' && !sameArea
        ? 'The before and after photographs do not appear to show the same area. Please capture the same location.'
        : reason,
    verified,
  };
}

/**
 * Calculates trusted server-side rewards based on verification and difficulty.
 */
export function computeRewards({ difficulty = 'Easy', withinTimeLimit = false, verified = false }) {
  if (!verified) {
    return {
      xp: 0,
      coins: 0,
      bossDamage: 0,
      timeBonusXp: 0,
      timeBonusCoins: 0,
      totalXp: 0,
      totalCoins: 0,
    };
  }

  const tier = REWARD_TABLE[difficulty] || REWARD_TABLE.Easy;
  const timeBonusXp = withinTimeLimit ? tier.bonusXp : 0;
  const timeBonusCoins = withinTimeLimit ? tier.bonusCoins : 0;

  return {
    xp: tier.xp,
    coins: tier.coins,
    bossDamage: tier.bossDamage,
    timeBonusXp,
    timeBonusCoins,
    totalXp: tier.xp + timeBonusXp,
    totalCoins: tier.coins + timeBonusCoins,
  };
}
