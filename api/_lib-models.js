// Model names and endpoints for /api/stream and /api/generate, in one place.
module.exports = {
  ANTHROPIC_URL: 'https://api.anthropic.com/v1/messages',
  ANTHROPIC_VERSION: '2023-06-01',
  OPENROUTER_URL: 'https://openrouter.ai/api/v1/chat/completions',
  SONG_MODEL: 'claude-sonnet-4-20250514',     // song writing, edits, variants
  SCORE_MODEL: 'claude-haiku-4-5-20251001',   // cheap 0-100 song scoring
};
