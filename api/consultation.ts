import nodemailer from 'nodemailer'
import { Pool } from 'pg'

declare const process: { env: Record<string, string | undefined> }

interface ConsultationPayload {
  fullName?: string
  phone?: string
  email?: string
  treatment?: string
  preferredDate?: string
  message?: string
  recaptchaToken?: string
}

interface LeadRecord {
  fullName: string
  phone: string
  email: string
  treatment: string
  preferredDate: string
  message: string
}

const CLINIC_ADDRESS =
  'Ground floor, New no 160, CMR Tower Old no 130, Gollavar Agraharam Rd, Old Washermanpet, Chennai, Tamil Nadu 600021'
const CLINIC_PHONE_PRIMARY = '+91 99404 42496'
const CLINIC_PHONE_SECONDARY = '+91 95662 25444'

let dbPool: Pool | null = null

function getDbPool(): Pool | null {
  if (dbPool) return dbPool

  const connectionString = process.env.DATABASE_URL
  const host = process.env.DB_HOST
  const database = process.env.DB_NAME

  if (!connectionString && (!host || !database)) {
    return null
  }

  dbPool = connectionString
    ? new Pool({
        connectionString,
        ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
      })
    : new Pool({
        host,
        port: Number(process.env.DB_PORT || 5432),
        database,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
      })

  return dbPool
}

async function saveLeadToSqlite(lead: LeadRecord): Promise<void> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const sqlite = (await import('node:sqlite' as string)) as {
    DatabaseSync: new (filePath: string) => {
      exec: (sql: string) => void
      prepare: (sql: string) => {
        run: (...params: unknown[]) => unknown
        all: (...params: unknown[]) => unknown[]
      }
      close: () => void
    }
  }

  const dbPath = path.resolve(process.env.SQLITE_PATH || './data/dev-leads.sqlite')
  fs.mkdirSync(path.dirname(dbPath), { recursive: true })

  const db = new sqlite.DatabaseSync(dbPath)
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS consultation_leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        treatment TEXT NOT NULL,
        preferred_date TEXT,
        message TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `)

    db.prepare(
      `INSERT INTO consultation_leads (full_name, phone, email, treatment, preferred_date, message)
       VALUES (?, ?, ?, ?, ?, ?)`,
    ).run(
      lead.fullName,
      lead.phone,
      lead.email,
      lead.treatment,
      lead.preferredDate || null,
      lead.message || null,
    )
  } finally {
    db.close()
  }
}

async function readLeadsFromSqlite(): Promise<unknown[]> {
  const fs = await import('node:fs')
  const path = await import('node:path')
  const dbPath = path.resolve(process.env.SQLITE_PATH || './data/dev-leads.sqlite')
  if (!fs.existsSync(dbPath)) return []

  const sqlite = (await import('node:sqlite' as string)) as {
    DatabaseSync: new (filePath: string) => {
      prepare: (sql: string) => { all: () => unknown[] }
      close: () => void
    }
  }

  const db = new sqlite.DatabaseSync(dbPath)
  try {
    return db
      .prepare(
        `SELECT id, full_name, phone, email, treatment, preferred_date, message, created_at
         FROM consultation_leads
         ORDER BY id DESC
         LIMIT 50`,
      )
      .all()
  } finally {
    db.close()
  }
}

async function saveLeadToPostgres(lead: LeadRecord): Promise<void> {
  const pool = getDbPool()
  if (!pool) return

  await pool.query(`
    CREATE TABLE IF NOT EXISTS consultation_leads (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      treatment TEXT NOT NULL,
      preferred_date TEXT,
      message TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)

  await pool.query(
    `INSERT INTO consultation_leads (full_name, phone, email, treatment, preferred_date, message)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      lead.fullName,
      lead.phone,
      lead.email,
      lead.treatment,
      lead.preferredDate || null,
      lead.message || null,
    ],
  )
}

async function saveLeadToDatabase(lead: LeadRecord): Promise<string> {
  if (process.env.DB_CLIENT === 'sqlite') {
    await saveLeadToSqlite(lead)
    return 'sqlite'
  }
  if (process.env.DATABASE_URL || (process.env.DB_HOST && process.env.DB_NAME)) {
    await saveLeadToPostgres(lead)
    return 'postgres'
  }
  return 'none'
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function parseCcEmails(raw?: string): string[] {
  if (!raw) return []
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter((item) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item))
}

async function verifyRecaptcha(token: string, secret: string): Promise<boolean> {
  const params = new URLSearchParams({ secret, response: token })
  const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  })
  if (!verifyRes.ok) return false
  const data = (await verifyRes.json()) as { success?: boolean }
  return Boolean(data.success)
}

function isConfiguredValue(val?: string): val is string {
  const trimmed = val?.trim()
  return Boolean(trimmed && !trimmed.startsWith('your_'))
}

function createMailTransporter() {
  const isGmailDev =
    process.env.EMAIL_MODE === 'gmail' || !isConfiguredValue(process.env.SMTP_HOST)

  if (isGmailDev) {
    const user = process.env.GMAIL_USER || process.env.SMTP_USER
    const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS
    if (!isConfiguredValue(user) || !isConfiguredValue(pass)) return null

    return nodemailer.createTransport({
      service: 'gmail',
      auth: { user: user.trim(), pass: pass.replace(/\s+/g, '') },
    })
  }

  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || 465)
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!isConfiguredValue(host) || !isConfiguredValue(user) || !isConfiguredValue(pass)) {
    return null
  }

  return nodemailer.createTransport({
    host: host.trim(),
    port,
    secure,
    auth: { user: user.trim(), pass: pass.replace(/\s+/g, '') },
  })
}

export async function GET(): Promise<Response> {
  if (process.env.DB_CLIENT !== 'sqlite') {
    return jsonResponse(
      { error: 'Lead inspection endpoint is only enabled in local SQLite dev mode (DB_CLIENT=sqlite).' },
      403,
    )
  }

  const leads = await readLeadsFromSqlite()
  return jsonResponse({
    storage: 'sqlite',
    path: process.env.SQLITE_PATH || './data/dev-leads.sqlite',
    count: leads.length,
    leads,
  })
}

export async function POST(request: Request): Promise<Response> {
  let body: ConsultationPayload
  try {
    body = (await request.json()) as ConsultationPayload
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400)
  }

  const fullName = (body.fullName ?? '').trim()
  const phone = (body.phone ?? '').trim()
  const email = (body.email ?? '').trim()
  const treatment = (body.treatment ?? '').trim()
  const preferredDate = (body.preferredDate ?? '').trim()
  const message = (body.message ?? '').trim()
  const recaptchaToken = (body.recaptchaToken ?? '').trim()

  if (fullName.length < 2) {
    return jsonResponse({ error: 'Please provide your full name.' }, 400)
  }
  if (phone.replace(/\D/g, '').length < 7) {
    return jsonResponse({ error: 'Please provide a valid phone number.' }, 400)
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: 'Please provide a valid email address.' }, 400)
  }
  if (!treatment) {
    return jsonResponse({ error: 'Please select an interested treatment.' }, 400)
  }
  if (!recaptchaToken) {
    return jsonResponse({ error: 'Please complete the Google reCAPTCHA verification.' }, 400)
  }

  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY?.trim()
  if (recaptchaSecret && !recaptchaSecret.startsWith('your_')) {
    const captchaOk = await verifyRecaptcha(recaptchaToken, recaptchaSecret)
    if (!captchaOk) {
      return jsonResponse({ error: 'reCAPTCHA verification failed. Please try again.' }, 400)
    }
  }

  let dbStorage = 'none'
  try {
    dbStorage = await saveLeadToDatabase({
      fullName,
      phone,
      email,
      treatment,
      preferredDate,
      message,
    })
  } catch (err) {
    console.error('Database insert failed:', err)
    return jsonResponse(
      { error: 'Unable to record consultation request in database.' },
      500,
    )
  }

  const transporter = createMailTransporter()
  if (!transporter) {
    if (dbStorage === 'sqlite') {
      return jsonResponse({
        ok: true,
        storage: 'sqlite',
        emailSent: false,
        message:
          'Saved to local SQLite DB (email skipped until GMAIL_USER & GMAIL_APP_PASSWORD are set in .env.local).',
      })
    }
    return jsonResponse(
      {
        error:
          'SMTP mail is not configured yet (set GMAIL_USER/GMAIL_APP_PASSWORD for dev or SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS for production).',
      },
      500,
    )
  }

  const senderEmail =
    process.env.SMTP_FROM_EMAIL ||
    process.env.GMAIL_USER ||
    process.env.SMTP_USER ||
    'aiskinclinic24@gmail.com'
  const fromAddress = `AISkin Clinic <${senderEmail}>`
  const clinicEmail = process.env.CLINIC_NOTIFY_EMAIL || 'aiskinclinic24@gmail.com'
  const ccEmails = parseCcEmails(process.env.CLINIC_CC_EMAILS)

  const safeName = escapeHtml(fullName)
  const safePhone = escapeHtml(phone)
  const safeEmail = escapeHtml(email)
  const safeTreatment = escapeHtml(treatment)
  const safeDate = escapeHtml(preferredDate || 'Flexible / Not specified')
  const safeMessage = escapeHtml(message || 'No additional notes provided.').replace(
    /\n/g,
    '<br />',
  )

  try {
    await transporter.sendMail({
      from: fromAddress,
      to: clinicEmail,
      ...(ccEmails.length > 0 ? { cc: ccEmails } : {}),
      replyTo: email,
      subject: `New Consultation Inquiry: ${fullName} — ${treatment}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #292123; max-width: 600px; margin: 0 auto; border: 1px solid #e8d8d4; border-radius: 12px; overflow: hidden;">
          <div style="background: #451A23; color: #FCF5F2; padding: 24px 28px;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #F7C1C1;">AISkin – New Lead Inquiry</p>
            <h2 style="margin: 8px 0 0; font-size: 22px; font-weight: normal;">Consultation Request from ${safeName}</h2>
          </div>
          <div style="padding: 24px 28px; background: #FFFFFF; line-height: 1.6; font-size: 14px;">
            <p><strong>Full Name:</strong> ${safeName}</p>
            <p><strong>Phone:</strong> ${safePhone}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Interested Treatment:</strong> ${safeTreatment}</p>
            <p><strong>Preferred Date:</strong> ${safeDate}</p>
            <p><strong>Message &amp; Goals:</strong><br />${safeMessage}</p>
          </div>
        </div>
      `,
    })
  } catch (err) {
    console.error('Clinic notification email failed:', err)
    const detail =
      process.env.DB_CLIENT === 'sqlite' && err instanceof Error ? ` (${err.message})` : ''
    return jsonResponse(
      { error: `Unable to send clinic notification email right now.${detail}` },
      502,
    )
  }

  let leadConfirmationSent = true
  try {
    await transporter.sendMail({
      from: fromAddress,
      to: email,
      replyTo: clinicEmail,
      subject: 'Consultation Request Received | AISkin Aesthetics & Anti-Aging',
      html: `
        <div style="font-family: Arial, sans-serif; color: #292123; max-width: 600px; margin: 0 auto; border: 1px solid #e8d8d4; border-radius: 12px; overflow: hidden;">
          <div style="background: #451A23; color: #FCF5F2; padding: 24px 28px;">
            <p style="margin: 0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #F7C1C1;">AISkin – Aesthetics &amp; Anti-Aging</p>
            <h2 style="margin: 8px 0 0; font-size: 22px; font-weight: normal;">Thank You, ${safeName}</h2>
          </div>
          <div style="padding: 24px 28px; background: #FCF5F2; line-height: 1.65; font-size: 14px;">
            <p>We have received your consultation inquiry and our clinic coordinator will contact you shortly to confirm your appointment.</p>
            <div style="background: #FFFFFF; border: 1px solid #e8d8d4; border-radius: 8px; padding: 16px; margin: 18px 0;">
              <p style="margin: 0 0 6px;"><strong>Interested Treatment:</strong> ${safeTreatment}</p>
              <p style="margin: 0;"><strong>Preferred Date:</strong> ${safeDate}</p>
            </div>
            <p style="margin: 16px 0 4px;"><strong>Clinic Address:</strong><br />${CLINIC_ADDRESS}</p>
            <p style="margin: 8px 0 0;"><strong>Direct Phone:</strong> ${CLINIC_PHONE_PRIMARY} / ${CLINIC_PHONE_SECONDARY}</p>
          </div>
        </div>
      `,
    })
  } catch (err) {
    console.error('Lead confirmation email failed:', err)
    leadConfirmationSent = false
  }

  return jsonResponse({
    ok: true,
    storage: dbStorage,
    leadConfirmationSent,
    message: leadConfirmationSent
      ? 'Your consultation request and confirmation email have been sent.'
      : 'Your consultation request has been received by our clinic team.',
  })
}