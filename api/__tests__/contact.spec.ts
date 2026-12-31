import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import handler, { type ApiResponse } from '../contact'

function createMockRes() {
  let statusCode = 200
  let jsonPayload: Record<string, unknown> | undefined

  const res: ApiResponse = {
    status(code: number) {
      statusCode = code
      return res
    },
    json(payload: Record<string, unknown>) {
      jsonPayload = payload
    },
  }

  return {
    res,
    getStatus: () => statusCode,
    getJson: () => jsonPayload,
  }
}

describe('POST /api/contact', () => {
  const originalEnv = { ...process.env }

  beforeEach(() => {
    process.env.RESEND_API_KEY = 're_test_key'
    process.env.CONTACT_TO_EMAIL = 'contact@leogarciacanelo.fr'
    process.env.CONTACT_FROM_EMAIL = 'Portfolio <contact@leogarciacanelo.fr>'
  })

  afterEach(() => {
    process.env = { ...originalEnv }
    vi.restoreAllMocks()
  })

  it('rejects non-POST methods with 405', async () => {
    const mock = createMockRes()
    await handler({ method: 'GET' }, mock.res)

    expect(mock.getStatus()).toBe(405)
  })

  it('returns 400 when required fields are missing or email is invalid', async () => {
    const mock = createMockRes()
    await handler(
      { method: 'POST', body: { name: 'Alice', email: 'not-an-email', message: 'Hello' } },
      mock.res
    )

    expect(mock.getStatus()).toBe(400)
  })

  it('silently accepts honeypot submissions without calling Resend', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const mock = createMockRes()

    await handler(
      {
        method: 'POST',
        body: { name: 'Bot', email: 'bot@spam.com', message: 'Buy now', website: 'http://spam.com' },
      },
      mock.res
    )

    expect(mock.getStatus()).toBe(200)
    expect(mock.getJson()).toEqual({ ok: true })
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('returns 503 when RESEND_API_KEY is missing', async () => {
    delete process.env.RESEND_API_KEY
    const mock = createMockRes()

    await handler(
      {
        method: 'POST',
        body: { name: 'Alice', email: 'alice@acme.com', message: 'Project inquiry' },
      },
      mock.res
    )

    expect(mock.getStatus()).toBe(503)
  })

  it('sends email via Resend and returns 200 on valid payload', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ id: 'email_123' }), { status: 200 })
    )
    const mock = createMockRes()

    await handler(
      {
        method: 'POST',
        body: {
          name: 'Alice Martin',
          email: 'alice@acme.com',
          company: 'Acme',
          service: 'Audit CI/CD',
          message: 'Hello Leo!',
        },
      },
      mock.res
    )

    expect(mock.getStatus()).toBe(200)
    expect(mock.getJson()).toEqual({ ok: true })
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://api.resend.com/emails',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Authorization: 'Bearer re_test_key',
        }),
      })
    )
  })

  it('returns 502 when Resend responds with an error', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('error', { status: 500 }))
    const mock = createMockRes()

    await handler(
      {
        method: 'POST',
        body: { name: 'Alice', email: 'alice@acme.com', message: 'Hello!' },
      },
      mock.res
    )

    expect(mock.getStatus()).toBe(502)
  })
})
