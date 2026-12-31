interface ContactRequestBody {
  name?: unknown
  email?: unknown
  company?: unknown
  service?: unknown
  message?: unknown
  website?: unknown
}

export interface ApiRequest {
  method?: string
  body?: ContactRequestBody | string
}

export interface ApiResponse {
  status(code: number): ApiResponse
  json(payload: Record<string, unknown>): void
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function parseBody(raw: ApiRequest['body']): ContactRequestBody | null {
  if (!raw) return null
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw)
      return parsed && typeof parsed === 'object' ? (parsed as ContactRequestBody) : null
    } catch {
      return null
    }
  }
  return typeof raw === 'object' ? raw : null
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = parseBody(req.body)
  if (!body) {
    return res.status(400).json({ error: 'Invalid request body' })
  }

  // Honeypot field: silently succeed for bots without sending an email
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const company = typeof body.company === 'string' ? body.company.trim() : ''
  const service = typeof body.service === 'string' ? body.service.trim() : 'General'
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || !EMAIL_REGEX.test(email) || !message) {
    return res.status(400).json({ error: 'Missing or invalid required fields' })
  }

  if (name.length > 120 || email.length > 200 || company.length > 150 || message.length > 5000) {
    return res.status(400).json({ error: 'Input exceeds maximum allowed length' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return res.status(503).json({ error: 'Email service is not configured' })
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'contact@leogarciacanelo.fr'
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <contact@leogarciacanelo.fr>'
  const subject = `[Portfolio Pro] ${service} — ${name}`

  const textLines = [
    `Nom : ${name}`,
    `Email : ${email}`,
    ...(company ? [`Entreprise : ${company}`] : []),
    `Besoin : ${service}`,
    '',
    message,
  ]

  const html = `
    <div style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6;">
      <h2 style="color: #163a63;">Nouveau message depuis le portfolio (/pro)</h2>
      <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
      <p><strong>Email :</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      ${company ? `<p><strong>Entreprise :</strong> ${escapeHtml(company)}</p>` : ''}
      <p><strong>Besoin :</strong> ${escapeHtml(service)}</p>
      <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `.trim()

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textLines.join('\n'),
        html,
      }),
    })

    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to send email' })
    }

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({ error: 'Failed to reach email service' })
  }
}
