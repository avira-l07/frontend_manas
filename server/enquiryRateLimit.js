/**
 * Server-side Rate Limiter and Rapid Duplicate Protection
 */
const submissionsMap = new Map();

// Clean up stale entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, timestamp] of submissionsMap.entries()) {
    if (now - timestamp > 60000) {
      submissionsMap.delete(key);
    }
  }
}, 300000);

export function checkRateLimit(clientIp, email) {
  const now = Date.now();
  const key = `${clientIp}_${email}`;

  if (submissionsMap.has(key)) {
    const lastTime = submissionsMap.get(key);
    // Enforce 10-second delay between submissions from same IP/email
    if (now - lastTime < 10000) {
      return { isRateLimited: true, retryAfterSeconds: Math.ceil((10000 - (now - lastTime)) / 1000) };
    }
  }

  submissionsMap.set(key, now);
  return { isRateLimited: false };
}
