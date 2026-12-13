// Request plumbing shared by /api/stream and /api/generate: CORS, the
// admin token, admin emails and the Supabase client.
const { createClient } = require('@supabase/supabase-js');

const ALLOWED_ORIGINS = ['https://www.mysoniq.com', 'https://mysoniq.com', 'https://soniq.vercel.app', 'http://localhost:3000', 'http://localhost:5000'];
const DEFAULT_ORIGIN = 'https://www.mysoniq.com';

// Emails that always get Studio plan + unlimited access (no admin token needed)
const ADMIN_EMAILS = new Set(['thealvindean@gmail.com', 'lamusicproducers8@gmail.com', 'amdesousa.exo@gmail.com']);

// Preview CORS is scoped to this project's preview subdomains only (never
// every *.vercel.app deploy on the planet).
const isPreviewOrigin = (origin) => /^https:\/\/soniq-[a-z0-9\-]+-alvindean\.vercel\.app$/i.test(origin)
  || /^https:\/\/soniq-[a-z0-9\-]+\.vercel\.app$/i.test(origin);

function applyCors(req, res) {
  const origin = req.headers.origin || '';
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGINS.includes(origin) || isPreviewOrigin(origin) ? origin : DEFAULT_ORIGIN);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Admin-Token');
}

function getSupabaseClient(token) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    global: { headers: token ? { Authorization: `Bearer ${token}` } : {} }
  });
}

// True when X-Admin-Token is the HMAC of the admin password. Needs a secret
// of 16+ chars and a password; otherwise no token is ever valid.
function isAdminToken(given) {
  if (!given) return false;
  const secret = process.env.ADMIN_TOKEN_SECRET;
  const adminPw = process.env.ADMIN_PASSWORD || '';
  if (!(secret && secret.length >= 16 && adminPw)) return false;
  const { createHmac } = require('crypto');
  return given === createHmac('sha256', secret).update(adminPw).digest('hex');
}

const signInRequired = (res) => res.status(401).json({ error: 'auth_required', message: 'Sign in to generate songs' });

// Signs the bearer-token user in. Returns { user, supabase }, or null after
// sending the error reply.
async function signIn(req, res) {
  const token = (req.headers.authorization || '').replace('Bearer ', '').trim();
  if (!token) { signInRequired(res); return null; }
  const supabase = getSupabaseClient(token);
  if (!supabase) { res.status(503).json({ error: 'auth service unavailable' }); return null; }
  const { data: { user }, error: authErr } = await supabase.auth.getUser();
  if (authErr || !user) { signInRequired(res); return null; }
  return { user, supabase };
}

// The plan on the user's profile row; 'free' when missing or unreadable.
async function profilePlan(supabase, userId, onError) {
  try {
    const { data: profile } = await supabase.from('profiles').select('plan').eq('id', userId).single();
    return profile?.plan || 'free';
  } catch (e) {
    if (onError) onError(e);
    return 'free';
  }
}

module.exports = { ALLOWED_ORIGINS, DEFAULT_ORIGIN, ADMIN_EMAILS, applyCors, isAdminToken, signIn, profilePlan };
