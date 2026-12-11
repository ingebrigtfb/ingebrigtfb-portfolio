import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PROJECT_TYPES = ['website', 'app', 'system', 'followup', 'other']

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot: real users never fill the hidden "company" field
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const projectType = typeof body.projectType === 'string' && PROJECT_TYPES.includes(body.projectType) ? body.projectType : 'other'

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'required' }, { status: 400 })
  }
  if (name.length > 120 || email.length > 200 || message.length > 5000 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  const user = process.env.EMAIL_USER
  const pass = process.env.EMAIL_PASSWORD
  if (!user || !pass) {
    console.error('Contact form: EMAIL_USER / EMAIL_PASSWORD are not set')
    return NextResponse.json({ error: 'server' }, { status: 500 })
  }

  try {
    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })
    await transporter.sendMail({
      from: `"Portfolio contact" <${user}>`,
      to: user,
      replyTo: { name, address: email },
      subject: `New enquiry (${projectType}) from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(email)}<br/><strong>Project type:</strong> ${escapeHtml(projectType)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('Contact form: failed to send email', error)
    return NextResponse.json({ error: 'server' }, { status: 502 })
  }
}
