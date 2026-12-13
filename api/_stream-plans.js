// Plan tables and plan-gated feature sets for /api/stream.

// free = 3 lifetime songs (trial); paid = monthly.
// The one plan table: /api/generate reads it too (via _gen-gate.js).
const PLAN_LIMITS = {
  free:                3,    // lifetime trial
  founding_t1:         20,   // per month ($5 early founder)
  founding_t1_annual:  20,
  founding_t2:         10,   // per month ($9.99 entry)
  founding_t2_annual:  10,
  pro:                 20,   // per month ($19)
  pro_annual:          20,
  studio:              50,   // per month ($49)
  studio_annual:       50,
  founding:            50,   // legacy
  starter:             10,   // legacy
  starter_annual:      10,
};

// Minimum quality score per plan (0 = no guarantee)
const PLAN_MIN_SCORES = {
  free:               0,
  founding_t2:        75,  founding_t2_annual:  75,
  founding_t1:        75,  founding_t1_annual:  75,
  pro:                81,  pro_annual:          81,
  studio:             85,  studio_annual:       85,
  founding:           85,
};

const PLAN_MAX_RETRIES = {
  founding_t2: 2, founding_t2_annual: 2,
  founding_t1: 2, founding_t1_annual: 2,
  pro: 2,         pro_annual: 2,
  studio: 3,      studio_annual: 3,
  founding: 3,
};

const FOUNDING_ALL = ['founding', 'founding_t1', 'founding_t1_annual', 'founding_t2', 'founding_t2_annual'];

// Free plan is restricted to these 6 base genres.
const FREE_GENRES = new Set(['pop', 'hiphop', 'rnb', 'rock', 'country', 'edm']);
// Any paid plan: unlocks all genres and the legacy (raw-message) features.
const PAID_PLANS = new Set(['pro', 'pro_annual', 'studio', 'studio_annual', ...FOUNDING_ALL, 'starter', 'starter_annual']);
// Platinum mode and PRISM concept rolls: top tier only.
const TOP_PLANS = new Set(['studio', 'studio_annual', ...FOUNDING_ALL]);
// Plans that see learned Suno settings (so only they pay the Redis read).
const STUDIO_PLANS = new Set(['studio', 'studio_annual', 'platinum', ...FOUNDING_ALL]);

const SUBSCRIPTION_HINTS = {
  founding_t2: 'Upgrade to Pro for 20 songs/month.',
  founding_t2_annual: 'Upgrade to Pro for 20 songs/month.',
  pro: 'Upgrade to Studio for 50 songs/month.',
  pro_annual: 'Upgrade to Studio for 50 songs/month.',
};

function upgradeHint(plan) {
  if (plan === 'free') return 'Your 3 free songs are used. Upgrade to keep creating.';
  return SUBSCRIPTION_HINTS[plan] || 'Contact info@mysoniq.com for Enterprise volume.';
}

module.exports = {
  PLAN_LIMITS, PLAN_MIN_SCORES, PLAN_MAX_RETRIES,
  FREE_GENRES, PAID_PLANS, TOP_PLANS, STUDIO_PLANS, upgradeHint
};
