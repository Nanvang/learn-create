/**
 * Resolve a public-folder asset path so it works both in local dev
 * (base = '/') and on GitHub Pages (base = '/learn-create/').
 *
 * Usage:  assetUrl('images/bittoken-coin.png')
 *         → '/learn-create/images/bittoken-coin.png'  (production)
 *         → '/images/bittoken-coin.png'               (local dev)
 */
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL ?? '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
