/**
 * GET /api/geo → { "country": "BR" } or { "country": null }
 *
 * Vercel adds the `x-vercel-ip-country` header to every request at its edge. This function only
 * echoes that two-letter code so the page can pick a language. It reads nothing else, stores
 * nothing, and the response is never cached, so one visitor's country is never served to another.
 */

/**
 * @param {string | string[] | undefined} value
 * @returns {string | null}
 */
export function readCountry(value) {
  const raw = Array.isArray(value) ? value[0] : value
  if (typeof raw !== 'string') return null
  const code = raw.trim().toUpperCase()
  return /^[A-Z]{2}$/.test(code) ? code : null
}

/**
 * Plain Node.js (req, res) signature: runs as a Vercel Function and as Vite dev middleware.
 * @param {{ headers: Record<string, string | string[] | undefined> }} req
 * @param {{ statusCode: number, setHeader(name: string, value: string): unknown, end(body?: string): unknown }} res
 */
export default function handler(req, res) {
  const country = readCountry(req.headers['x-vercel-ip-country'])
  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'private, no-store')
  res.end(JSON.stringify({ country }))
}
