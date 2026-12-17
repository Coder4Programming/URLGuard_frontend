const PRIVATE_IP_PATTERNS = [
  /^localhost$/i,
  /^127\.\d+\.\d+\.\d+$/,
  /^10\.\d+\.\d+\.\d+$/,
  /^192\.168\.\d+\.\d+$/,
  /^172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+$/,
  /^169\.254\.\d+\.\d+$/,
  /^0\.0\.0\.0$/,
  /^::1$/,
];

/**
 * Validates and normalizes a user-submitted URL without making any network request.
 * Returns { valid, normalizedUrl, domain, error, isPrivateHost }.
 */
export function validateAndNormalizeUrl(rawInput) {
  if (!rawInput || typeof rawInput !== 'string') {
    return { valid: false, error: 'Please enter a URL to inspect.' };
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, error: 'URL input cannot be empty.' };
  }

  if (trimmed.length > 2048) {
    return { valid: false, error: 'URL exceeds the maximum supported length of 2,048 characters.' };
  }

  // Reject dangerous schemes immediately
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    return { valid: false, error: 'Unsupported or unsafe URL scheme. Use http:// or https://.' };
  }

  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withScheme);

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { valid: false, error: 'Only HTTP and HTTPS URLs are supported for analysis.' };
    }

    const hostname = parsed.hostname.toLowerCase();
    if (!hostname || (!hostname.includes('.') && !PRIVATE_IP_PATTERNS.some((p) => p.test(hostname)))) {
      return { valid: false, error: 'Please enter a valid domain name or public URL.' };
    }

    const isPrivateHost = PRIVATE_IP_PATTERNS.some((pattern) => pattern.test(hostname));
    if (isPrivateHost) {
      return {
        valid: false,
        isPrivateHost: true,
        error: 'Private, loopback, and internal network addresses are blocked by SSRF policy.',
      };
    }

    return {
      valid: true,
      normalizedUrl: parsed.href,
      domain: hostname,
      protocol: parsed.protocol.replace(':', ''),
      pathname: parsed.pathname || '/',
      hasQueryParams: Boolean(parsed.search),
    };
  } catch {
    return {
      valid: false,
      error: 'The entered text is not a valid URL format. Example: https://example.com/login',
    };
  }
}

/**
 * Redacts query parameters from URLs when displaying compact summaries if needed.
 */
export function stripSensitiveQuery(urlString) {
  try {
    const parsed = new URL(urlString);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return urlString;
  }
}
