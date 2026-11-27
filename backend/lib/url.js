const SUPPORTED_DOMAINS = [
  'youtube.com', 'youtu.be',
  'instagram.com',
  'twitter.com', 'x.com',
  'tiktok.com',
  'facebook.com',
  'vimeo.com',
  'dailymotion.com',
];

// Exact host or a subdomain of it. `includes` would accept youtube.com.evil.test.
function isSupportedUrl(string) {
  try {
    const url = new URL(string);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return false;
    return SUPPORTED_DOMAINS.some(
      (d) => url.hostname === d || url.hostname.endsWith(`.${d}`)
    );
  } catch {
    return false;
  }
}

function isValidFormatId(id) {
  return typeof id === 'string' && /^[A-Za-z0-9._+-]{1,64}$/.test(id);
}

module.exports = { isSupportedUrl, isValidFormatId };
