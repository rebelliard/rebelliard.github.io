/** Reading time at about 200 words a minute. Never less than 1. */
export function readingMinutes(body = '') {
  const words = body
    .replace(/```[\s\S]*?```/g, '')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
