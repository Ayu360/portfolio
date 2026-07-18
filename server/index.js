import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

app.use(cors({ origin: ORIGIN }))
app.use(express.json())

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

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/contact', async (req, res) => {
  console.log('req.body', req.body)
  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email and message are required' })
  }

  console.log(`[contact] ${new Date().toISOString()} — ${name} <${email}>: ${message}`)

  if (!transporter) {
    // No SMTP configured — request is logged server-side, respond success so UX isn't blocked.
    return res.status(200).json({ ok: true, mailed: false })
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    return res.status(200).json({ ok: true, mailed: true })
  } catch (err) {
    console.error('[contact] mail error:', err.message)
    return res.status(500).json({ error: 'Failed to send message' })
  }
})

app.listen(PORT, () => {
  console.log(`Portfolio API server running on http://localhost:${PORT}`)
})
