import { describe, expect, it } from 'vitest'
import handler, { readCountry } from './geo.js'

function fakeRes() {
  const headers: Record<string, string> = {}
  const res = {
    statusCode: 0,
    body: '',
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value
    },
    end(chunk?: string) {
      res.body = chunk ?? ''
    },
  }
  return { res, headers }
}

describe('readCountry', () => {
  it('accepts a two-letter ISO code and upper-cases it', () => {
    expect(readCountry('BR')).toBe('BR')
    expect(readCountry('cn')).toBe('CN')
    expect(readCountry(['PT', 'BR'])).toBe('PT')
  })

  it('rejects missing or malformed values', () => {
    expect(readCountry(undefined)).toBeNull()
    expect(readCountry('')).toBeNull()
    expect(readCountry('BRA')).toBeNull()
    expect(readCountry('<script>')).toBeNull()
  })
})

describe('GET /api/geo', () => {
  it('returns the country Vercel detected, uncached', () => {
    const { res, headers } = fakeRes()
    handler({ headers: { 'x-vercel-ip-country': 'BR' } }, res)
    expect(res.statusCode).toBe(200)
    expect(headers['content-type']).toMatch(/application\/json/)
    expect(headers['cache-control']).toBe('private, no-store')
    expect(JSON.parse(res.body)).toEqual({ country: 'BR' })
  })

  it('returns null when the header is absent (local or non-Vercel hosting)', () => {
    const { res } = fakeRes()
    handler({ headers: {} }, res)
    expect(JSON.parse(res.body)).toEqual({ country: null })
  })
})
