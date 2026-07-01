import nodemailer from "nodemailer";

// ---------------------------------------------------------------------------
// Detect SMTP configuration availability
// ---------------------------------------------------------------------------
const smtpHost = process.env.SMTP_HOST?.trim();
const smtpPort = parseInt(process.env.SMTP_PORT ?? "587", 10);
const smtpUser = process.env.SMTP_USER?.trim();
const smtpPass = process.env.SMTP_PASS?.trim();
const smtpFrom = process.env.SMTP_FROM?.trim() ?? "LazyNoter <no-reply@lazynoter.app>";
const smtpInsecure = process.env.SMTP_INSECURE === "true";

const isSmtpConfigured = Boolean(smtpHost && smtpUser && smtpPass);

// Create transporter only when SMTP is fully configured
const transporter = isSmtpConfigured
  ? nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465 && !smtpInsecure, // TLS on 465, STARTTLS on 587
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      tls: {
        rejectUnauthorized: !smtpInsecure,
      },
    })
  : null;

// ---------------------------------------------------------------------------
// OTP Email Template
// ---------------------------------------------------------------------------
function buildOtpEmailHtml(code: string): string {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Your LazyNoter Verification Code</title>
  </head>
  <body style="margin:0;padding:0;background:#0f0f12;font-family:'Segoe UI',Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
      <tr>
        <td align="center">
          <table width="480" cellpadding="0" cellspacing="0"
            style="background:#1a1a24;border-radius:16px;overflow:hidden;border:1px solid #2a2a3a;">
            <!-- Header -->
            <tr>
              <td style="padding:32px 40px 24px;background:linear-gradient(135deg,#6366f1,#8b5cf6);">
                <h1 style="margin:0;color:#fff;font-size:24px;font-weight:700;letter-spacing:-0.5px;">
                  LazyNoter
                </h1>
                <p style="margin:8px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">
                  Your AI-powered note companion
                </p>
              </td>
            </tr>
            <!-- Body -->
            <tr>
              <td style="padding:36px 40px;">
                <p style="margin:0 0 16px;color:#a1a1aa;font-size:15px;line-height:1.6;">
                  Here is your one-time verification code. It expires in
                  <strong style="color:#c4b5fd;">10 minutes</strong>.
                </p>
                <!-- OTP Code Block -->
                <div style="margin:28px 0;text-align:center;">
                  <div style="display:inline-block;background:#0f0f12;border:2px dashed #6366f1;
                    border-radius:12px;padding:20px 40px;">
                    <span style="font-size:42px;font-weight:800;letter-spacing:12px;
                      color:#a78bfa;font-family:'Courier New',monospace;">
                      ${code}
                    </span>
                  </div>
                </div>
                <p style="margin:0 0 8px;color:#71717a;font-size:13px;line-height:1.6;">
                  If you did not request this code, you can safely ignore this email.
                  Your account remains secure.
                </p>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="padding:20px 40px;border-top:1px solid #2a2a3a;text-align:center;">
                <p style="margin:0;color:#52525b;font-size:12px;">
                  © ${new Date().getFullYear()} LazyNoter. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
}

// ---------------------------------------------------------------------------
// sendOtpEmail — Main export
// Falls back to stdout console debug mode when SMTP is not configured
// ---------------------------------------------------------------------------
export async function sendOtpEmail(to: string, code: string): Promise<void> {
  if (!isSmtpConfigured || !transporter) {
    // ── SMTP FALLBACK: Terminal Debug Mode ──────────────────────────────────
    console.log("\n╔══════════════════════════════════════════════════╗");
    console.log("║         [LazyNoter] OTP DEBUG — STDOUT MODE       ║");
    console.log("╠══════════════════════════════════════════════════╣");
    console.log(`║  To      : ${to.padEnd(38)} ║`);
    console.log(`║  OTP Code: ${code.padEnd(38)} ║`);
    console.log("║  Expires : 10 minutes from now                   ║");
    console.log("╚══════════════════════════════════════════════════╝\n");
    return;
  }

  // ── SMTP: Send real email ─────────────────────────────────────────────────
  await transporter.sendMail({
    from: smtpFrom,
    to,
    subject: `${code} is your LazyNoter verification code`,
    text: `Your LazyNoter verification code is: ${code}\n\nThis code expires in 10 minutes.\n\nIf you did not request this, please ignore this email.`,
    html: buildOtpEmailHtml(code),
  });

  console.log(`[MailService] OTP email sent successfully to: ${to}`);
}
