function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function createEmailLayout({ title, subtitle, bodyHtml }) {
  return `
  <!doctype html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${escapeHtml(title)}</title>
    </head>
    <body style="margin:0;padding:0;background:#0a0a0a;font-family:Inter,Segoe UI,Arial,sans-serif;color:#ffffff;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:linear-gradient(135deg,#0a0a0a 0%,#1a0a2e 50%,#2d1b69 100%);padding:32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:640px;background:rgba(255,255,255,0.04);border:1px solid rgba(139,92,246,0.35);border-radius:16px;overflow:hidden;">
              <tr>
                <td style="padding:28px 28px 16px;background:rgba(139,92,246,0.12);border-bottom:1px solid rgba(139,92,246,0.35);">
                  <div style="font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#d8ccff;font-weight:700;">Scenox</div>
                  <h1 style="margin:10px 0 6px;font-size:24px;line-height:1.3;color:#ffffff;">${escapeHtml(title)}</h1>
                  <p style="margin:0;font-size:14px;line-height:1.6;color:#d6d3f0;">${escapeHtml(subtitle)}</p>
                </td>
              </tr>
              <tr>
                <td style="padding:24px 28px;color:#f5f3ff;font-size:14px;line-height:1.7;">
                  ${bodyHtml}
                </td>
              </tr>
              <tr>
                <td style="padding:16px 28px 24px;border-top:1px solid rgba(139,92,246,0.2);color:#b6b1d4;font-size:12px;line-height:1.6;">
                  This is an automated message from Scenox contact form.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `
}

async function sendBrevoEmail({ toEmail, toName, subject, textContent, htmlContent, replyTo }) {
  const apiKey = process.env.BREVO_API_KEY
  const senderEmail = process.env.BREVO_SENDER_EMAIL
  const senderName = process.env.BREVO_SENDER_NAME || 'Scenox'
  const baseUrl = process.env.BREVO_BASE_URL || 'https://api.brevo.com'

  if (!apiKey) throw new Error('BREVO_API_KEY not set')
  if (!senderEmail) throw new Error('BREVO_SENDER_EMAIL not set')
  if (!toEmail) throw new Error('Recipient email is required')

  const payload = {
    sender: { email: senderEmail, name: senderName },
    to: [{ email: toEmail, name: toName || undefined }],
    subject,
    textContent,
    htmlContent,
  }

  if (replyTo) {
    payload.replyTo = replyTo
  }

  const response = await fetch(`${baseUrl}/v3/smtp/email`, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Brevo send failed: ${response.status} ${text}`)
  }

  return response.json()
}

export async function sendContactNotificationToAdmin({ name, email, company, service, message }) {
  const ownerEmail = process.env.CONTACT_RECEIVER_EMAIL
  if (!ownerEmail) throw new Error('CONTACT_RECEIVER_EMAIL not set')

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeCompany = escapeHtml(company || '-')
  const safeService = escapeHtml(service || '-')
  const safeMessage = escapeHtml(message)

  const subject = `New contact form submission from ${name}`
  const textContent = [
    'New contact form submission:',
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || '-'}`,
    `Service: ${service || '-'}`,
    `Message: ${message}`,
  ].join('\n')

  const bodyHtml = `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
      <tr>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);background:rgba(139,92,246,0.08);color:#ffffff;font-weight:600;width:140px;">Name</td>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);color:#f5f3ff;">${safeName}</td>
      </tr>
      <tr>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);background:rgba(139,92,246,0.08);color:#ffffff;font-weight:600;">Email</td>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);color:#f5f3ff;">${safeEmail}</td>
      </tr>
      <tr>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);background:rgba(139,92,246,0.08);color:#ffffff;font-weight:600;">Company</td>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);color:#f5f3ff;">${safeCompany}</td>
      </tr>
      <tr>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);background:rgba(139,92,246,0.08);color:#ffffff;font-weight:600;">Service</td>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);color:#f5f3ff;">${safeService}</td>
      </tr>
      <tr>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);background:rgba(139,92,246,0.08);color:#ffffff;font-weight:600;vertical-align:top;">Message</td>
        <td style="padding:10px 12px;border:1px solid rgba(139,92,246,0.25);color:#f5f3ff;white-space:pre-line;">${safeMessage.replace(/\n/g, '<br/>')}</td>
      </tr>
    </table>
  `

  const htmlContent = createEmailLayout({
    title: 'New Contact Submission',
    subtitle: 'A new lead has submitted your website contact form.',
    bodyHtml,
  })

  return sendBrevoEmail({
    toEmail: ownerEmail,
    subject,
    textContent,
    htmlContent,
    replyTo: { email },
  })
}

export async function sendContactAcknowledgementToUser({ name, email }) {
  const safeName = escapeHtml(name)

  const bodyHtml = `
    <p style="margin:0 0 12px;">Hi ${safeName},</p>
    <p style="margin:0 0 12px;">Thanks for reaching out to <strong>Scenox</strong>. We have received your message successfully.</p>
    <p style="margin:0 0 16px;">Our team will review your requirements and get in contact with you soon.</p>
    <div style="display:inline-block;padding:10px 14px;border-radius:10px;background:rgba(139,92,246,0.16);border:1px solid rgba(139,92,246,0.35);color:#ede9fe;font-size:13px;">
      Expected response: within 24–48 hours
    </div>
    <p style="margin:20px 0 0;">— Scenox Team</p>
  `

  const htmlContent = createEmailLayout({
    title: 'We Received Your Message',
    subtitle: 'Thank you for contacting Scenox.',
    bodyHtml,
  })

  return sendBrevoEmail({
    toEmail: email,
    toName: name,
    subject: 'We received your message',
    textContent: `Hi ${name},\n\nWe received your message and will get in contact with you soon.\n\n- Scenox Team`,
    htmlContent,
  })
}
