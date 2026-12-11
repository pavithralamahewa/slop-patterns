/* The AI-native audit ($2,500). Goes to the 15-minute call until AUDIT_PAY_URL
   (a Stripe Payment Link, https only) is set. The subscription stays on the call.
   Old ?tier=review links now land on the audit too; the $349 review is retired. */
const CAL = 'https://cal.com/precious-studio/15min';
const DEFAULT_REVIEW_PAY_URL = 'https://buy.stripe.com/bJeeVeb5G6Tv2mP6IG7Vm00';

function httpsUrl(raw) {
  if (!raw) return '';
  try {
    const u = new URL(String(raw).trim());
    if (u.protocol !== 'https:') return '';
    return u;
  } catch (e) {
    return '';
  }
}

function mediumOf(q) {
  const m = q.get('utm_medium') || q.get('medium') || 'home';
  return m === 'research' ? 'research' : 'home';
}

function tierOf(q) {
  const t = q.get('tier') || q.get('utm_content') || 'audit';
  if (t === 'subscription' || t === 'audit') return t;
  return 'audit';
}

function withUtm(target, medium, tier) {
  const u = new URL(target);
  u.searchParams.set('utm_source', 'sloppatterns');
  u.searchParams.set('utm_medium', medium);
  u.searchParams.set('utm_campaign', 'launch');
  u.searchParams.set('utm_content', tier);
  u.searchParams.set('tier', tier);
  return u.toString();
}

function buildLocation(env, search) {
  const q = new URLSearchParams(search || '');
  const medium = mediumOf(q);
  const tier = tierOf(q);
  if (tier === 'subscription') {
    return withUtm(CAL, medium, tier);
  }
  const override = httpsUrl(env && env.AUDIT_PAY_URL);
  return withUtm(override || CAL, medium, 'audit');
}

module.exports = function pay(req, res) {
  const host = (req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || 'sloppatterns.com';
  const incoming = new URL(req.url, 'https://' + host);
  const location = buildLocation(process.env, incoming.searchParams.toString());
  res.writeHead(302, { Location: location, 'Cache-Control': 'no-store' });
  res.end();
};

module.exports.buildLocation = buildLocation;
module.exports.withUtm = withUtm;
module.exports.DEFAULT_REVIEW_PAY_URL = DEFAULT_REVIEW_PAY_URL;
module.exports.CAL = CAL;
