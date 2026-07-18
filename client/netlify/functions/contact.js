import nodemailer from 'nodemailer'

let transporter = null
if (process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  let body
  try {
    body = JSON.parse(event.body || '{}')
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) }
  }

  const { name, email, message } = body

  if (!name || !email || !message) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'name, email and message are required' }),
    }
  }

  console.log(`[contact] ${new Date().toISOString()} — ${name} <${email}>: ${message}`)

  if (!transporter) {
    return { statusCode: 200, body: JSON.stringify({ ok: true, mailed: false }) }
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    return { statusCode: 200, body: JSON.stringify({ ok: true, mailed: true }) }
  } catch (err) {
    console.error('[contact] mail error:', err.message)
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to send message' }) }
  }
}
