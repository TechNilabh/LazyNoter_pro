"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOtpEmail = sendOtpEmail;
const nodemailer_1 = __importDefault(require("nodemailer"));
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
    ? nodemailer_1.default.createTransport({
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
// Neo-Brutalist OTP Email Template
// Brand tokens: #F9F9F7 bone canvas · #111111 hard border · #6366F1 violet accent
// Mascot team: Nappy (purple) · Wakey (mustard yellow) · Drowsy (deep blue)
// ---------------------------------------------------------------------------
function buildOtpEmailHtml(code) {
    const year = new Date().getFullYear();
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Your LazyNoter Verification Code</title>
</head>
<body style="margin:0;padding:0;background:#E8E8E2;font-family:Arial,Helvetica,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px;">
    <tr>
      <td align="center">

        <!-- ═══════════ OUTER CARD ═══════════ -->
        <table width="520" cellpadding="0" cellspacing="0"
          style="background:#F9F9F7;border:3px solid #111111;box-shadow:8px 8px 0px #111111;max-width:520px;">

          <!-- ── HEADER BAND ───────────────────────────────── -->
          <tr>
            <td style="background:#111111;padding:20px 32px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0;color:#F9F9F7;font-size:11px;font-weight:800;
                      letter-spacing:3px;text-transform:uppercase;">LazyNoter</p>
                    <h1 style="margin:4px 0 0;color:#F9F9F7;font-size:22px;font-weight:900;
                      letter-spacing:-0.5px;text-transform:uppercase;line-height:1;">
                      Verify Your Brain.
                    </h1>
                  </td>
                  <!-- Signal dots -->
                  <td align="right" valign="middle">
                    <span style="display:inline-block;width:10px;height:10px;
                      background:#6366F1;border-radius:50%;margin-right:4px;"></span>
                    <span style="display:inline-block;width:10px;height:10px;
                      background:#E5C517;border-radius:50%;margin-right:4px;"></span>
                    <span style="display:inline-block;width:10px;height:10px;
                      background:#3B82F6;border-radius:50%;"></span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── MASCOT TEAM ROW ──────────────────────────── -->
          <tr>
            <td style="padding:28px 32px 20px;border-bottom:2.5px solid #111111;background:#F9F9F7;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>

                  <!-- ── NAPPY — Slate Purple ──────────────── -->
                  <td width="33%" align="center" valign="bottom" style="padding-bottom:8px;">
                    <table cellpadding="0" cellspacing="0" align="center" style="position:relative;">
                      <!-- Ears Row -->
                      <tr>
                        <td align="center">
                          <table cellpadding="0" cellspacing="0" style="width:76px;">
                            <tr>
                              <!-- Left Ear -->
                              <td align="left">
                                <div style="width:16px;height:12px;background:#8B5CF6;
                                  border:3px solid #111111;border-radius:10px 10px 0 0;
                                  transform:rotate(-15deg);margin-left:-2px;"></div>
                              </td>
                              <!-- Space -->
                              <td></td>
                              <!-- Right Ear -->
                              <td align="right">
                                <div style="width:16px;height:12px;background:#8B5CF6;
                                  border:3px solid #111111;border-radius:10px 10px 0 0;
                                  transform:rotate(15deg);margin-right:-2px;"></div>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td>
                          <table width="70" cellpadding="0" cellspacing="0"
                            style="background:#8B5CF6;border:3px solid #111111;
                              border-radius:12px;box-shadow:4px 4px 0px #111111;overflow:hidden;">
                            <!-- Top Spacer -->
                            <tr><td height="12"></td></tr>
                            <!-- Solid black horizontal mask band -->
                            <tr>
                              <td style="background:#111111;padding:4px 0;text-align:center;">
                                <!-- Thin white eye slits -->
                                <table cellpadding="0" cellspacing="0" align="center" style="width:100%;">
                                  <tr>
                                    <td align="center" width="50%">
                                      <div style="width:14px;height:2.5px;background:#FFFFFF;border-radius:2px;"></div>
                                    </td>
                                    <td align="center" width="50%">
                                      <div style="width:14px;height:2.5px;background:#FFFFFF;border-radius:2px;"></div>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                            <!-- Body bottom spacer -->
                            <tr><td height="36" style="background:#8B5CF6;"></td></tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:10px 0 0;font-size:10px;font-weight:900;
                      text-transform:uppercase;letter-spacing:1.5px;color:#111111;">Nappy</p>
                  </td>

                  <!-- ── WAKEY — Vibrant Mustard Yellow ───────── -->
                  <td width="33%" align="center" valign="bottom" style="padding-bottom:8px;">
                    <table cellpadding="0" cellspacing="0" align="center">
                      <!-- Antennae Row -->
                      <tr>
                        <td align="center">
                          <table cellpadding="0" cellspacing="0" style="width:76px;margin-bottom:-2px;">
                            <tr>
                              <!-- Left Antenna -->
                              <td align="center" width="50%">
                                <table cellpadding="0" cellspacing="0" align="center">
                                  <tr>
                                    <td align="center">
                                      <div style="width:8px;height:8px;background:#8B5CF6;
                                        border:2.5px solid #111111;border-radius:50%;"></div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td align="center">
                                      <div style="width:2.5px;height:12px;background:#111111;"></div>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                              <!-- Right Antenna -->
                              <td align="center" width="50%">
                                <table cellpadding="0" cellspacing="0" align="center">
                                  <tr>
                                    <td align="center">
                                      <div style="width:8px;height:8px;background:#8B5CF6;
                                        border:2.5px solid #111111;border-radius:50%;"></div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td align="center">
                                      <div style="width:2.5px;height:12px;background:#111111;"></div>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td>
                          <table width="70" cellpadding="0" cellspacing="0"
                            style="background:#E5C517;border:3px solid #111111;
                              border-radius:12px;box-shadow:4px 4px 0px #111111;overflow:hidden;">
                            <!-- Top Spacer -->
                            <tr><td height="12"></td></tr>
                            <!-- Mask holding wide circular eyes with crisp black pupils -->
                            <tr>
                              <td style="background:#111111;padding:3px 0;text-align:center;">
                                <table cellpadding="0" cellspacing="0" align="center" style="width:100%;">
                                  <tr>
                                    <td align="center" width="50%">
                                      <!-- Wide eye left -->
                                      <div style="width:15px;height:15px;background:#FFFFFF;
                                        border-radius:50%;position:relative;display:inline-block;
                                        text-align:center;vertical-align:middle;">
                                        <div style="width:6px;height:6px;background:#111111;
                                          border-radius:50%;margin-top:4.5px;display:inline-block;"></div>
                                      </div>
                                    </td>
                                    <td align="center" width="50%">
                                      <!-- Wide eye right -->
                                      <div style="width:15px;height:15px;background:#FFFFFF;
                                        border-radius:50%;position:relative;display:inline-block;
                                        text-align:center;vertical-align:middle;">
                                        <div style="width:6px;height:6px;background:#111111;
                                          border-radius:50%;margin-top:4.5px;display:inline-block;"></div>
                                      </div>
                                    </td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                            <!-- Body bottom spacer -->
                            <tr><td height="36" style="background:#E5C517;"></td></tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:10px 0 0;font-size:10px;font-weight:900;
                      text-transform:uppercase;letter-spacing:1.5px;color:#111111;">Wakey</p>
                  </td>

                  <!-- ── DROWSY — Deep Royal Blue ───────────── -->
                  <td width="33%" align="center" valign="bottom" style="padding-bottom:8px;">
                    <table cellpadding="0" cellspacing="0" align="center">
                      <!-- Body -->
                      <tr>
                        <td>
                          <!-- Wrap in helper to allow absolute positioning of bubble -->
                          <div style="position:relative;width:76px;height:72px;">
                            <!-- Royal Blue soft-cornered body -->
                            <table width="70" cellpadding="0" cellspacing="0"
                              style="background:#1E40AF;border:3px solid #111111;
                                border-radius:12px;box-shadow:4px 4px 0px #111111;overflow:hidden;
                                position:absolute;top:0;left:0;z-index:5;">
                              <!-- Top Spacer -->
                              <tr><td height="12"></td></tr>
                              <!-- Mask holding sleepy eye slits -->
                              <tr>
                                <td style="background:#111111;padding:4px 0;text-align:center;">
                                  <table cellpadding="0" cellspacing="0" align="center" style="width:100%;">
                                    <tr>
                                      <td align="center" width="50%">
                                        <div style="width:14px;height:2.5px;background:#FFFFFF;border-radius:1px;"></div>
                                      </td>
                                      <td align="center" width="50%">
                                        <div style="width:14px;height:2.5px;background:#FFFFFF;border-radius:1px;"></div>
                                      </td>
                                    </tr>
                                  </table>
                                </td>
                              </tr>
                              <!-- Body bottom spacer -->
                              <tr><td height="36" style="background:#1E40AF;"></td></tr>
                            </table>

                            <!-- Translucent light-blue circular breathing bubble overlay -->
                            <div style="position:absolute;bottom:-4px;right:-4px;width:24px;height:24px;
                              background:rgba(147, 197, 253, 0.75);border:2px solid #111111;
                              border-radius:50%;z-index:10;box-shadow:1px 1px 0px #111111;"></div>
                          </div>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:10px 0 0;font-size:10px;font-weight:900;
                      text-transform:uppercase;letter-spacing:1.5px;color:#111111;">Drowsy</p>
                  </td>

                </tr>
              </table>
            </td>
          </tr>

          <!-- ── BODY COPY ─────────────────────────────────── -->
          <tr>
            <td style="padding:28px 32px 20px;">
              <p style="margin:0 0 6px;font-size:12px;font-weight:800;
                text-transform:uppercase;letter-spacing:2px;color:#6366F1;">
                One-Time Verification Code
              </p>
              <p style="margin:0 0 24px;font-size:15px;color:#333333;line-height:1.7;font-weight:500;">
                The LazyNoter crew sent you this 6-digit code to prove you're
                <strong style="color:#111111;">really you</strong>.
                It expires in <strong style="color:#6366F1;">10 minutes</strong>.
                Do not share it with anyone.
              </p>

              <!-- OTP CODE BLOCK -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <table cellpadding="0" cellspacing="0"
                      style="background:#6366F1;border:3px solid #111111;
                        box-shadow:5px 5px 0 #111111;">
                      <tr>
                        <td style="padding:18px 40px;">
                          <p style="margin:0 0 4px;font-size:10px;font-weight:800;
                            text-transform:uppercase;letter-spacing:3px;color:rgba(255,255,255,0.7);">
                            Your Code
                          </p>
                          <span style="font-size:48px;font-weight:900;letter-spacing:14px;
                            color:#FFFFFF;font-family:'Courier New',Courier,monospace;
                            display:block;line-height:1;">
                            ${code}
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Security note -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                <tr>
                  <td style="background:#FFF8E1;border:2px solid #E5C517;
                    border-left:5px solid #E5C517;padding:12px 16px;">
                    <p style="margin:0;font-size:12px;color:#555533;font-weight:600;line-height:1.6;">
                      ⚠️ <strong>Security alert:</strong> If you did not request this code,
                      someone may be attempting to access your account.
                      You can safely ignore this email — no action needed.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── FOOTER ────────────────────────────────────── -->
          <tr>
            <td style="background:#111111;padding:16px 32px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0;color:#888888;font-size:11px;font-weight:500;">
                      © ${year} LazyNoter · Your AI-Powered Second Brain
                    </p>
                  </td>
                  <td align="right">
                    <p style="margin:0;font-size:10px;color:#555555;font-weight:700;
                      text-transform:uppercase;letter-spacing:1px;">
                      lazynoter.app
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- ═══════════ END CARD ═══════════ -->

      </td>
    </tr>
  </table>
</body>
</html>`;
}
// ---------------------------------------------------------------------------
// sendOtpEmail — Main export
// Falls back to stdout console debug mode when SMTP is not configured
// ---------------------------------------------------------------------------
// ⚠️  CLOUD-HOST WARNING ────────────────────────────────────────────────────
// Gmail SMTP (smtp.gmail.com:587) is frequently unreachable from cloud hosts
// like Render because they block outbound SMTP ports (25, 465, 587) on free
// plans to prevent spam.  Symptoms: ETIMEDOUT on CONN.
//
// Even with a valid Google App Password this will fail if Render blocks the port.
//
// RECOMMENDED MIGRATION: Switch to a transactional email API that uses HTTPS
// (port 443) — completely immune to SMTP port-blocking:
//   • Resend       → https://resend.com          (generous free tier, great DX)
//   • SendGrid     → https://sendgrid.com
//   • Mailgun      → https://mailgun.com
//   • Brevo        → https://brevo.com
//
// Replace this service with their Node.js SDK and set RESEND_API_KEY (or
// equivalent) as an env var on Render instead of SMTP_* vars.
// ─────────────────────────────────────────────────────────────────────────────
const SMTP_SEND_TIMEOUT_MS = 10000; // 10 s — fail fast instead of hanging
/** Wraps sendMail in a hard timeout so a stalled SMTP connection fails cleanly. */
async function sendMailWithTimeout(options) {
    if (!transporter)
        throw new Error("[MailService] Transporter not initialised.");
    const sendPromise = transporter.sendMail(options);
    const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("SMTP connection timed out after 10 s. " +
        "Render likely blocks outbound SMTP port 587/465. " +
        "Migrate to a transactional email API (Resend, SendGrid, Mailgun).")), SMTP_SEND_TIMEOUT_MS));
    await Promise.race([sendPromise, timeoutPromise]);
}
async function sendOtpEmail(to, code) {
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
    try {
        await sendMailWithTimeout({
            from: smtpFrom,
            to,
            subject: `${code} — Your LazyNoter Verification Code`,
            text: `Your LazyNoter verification code is: ${code}\n\nThis code expires in 10 minutes.\n\nIf you did not request this, please ignore this email.`,
            html: buildOtpEmailHtml(code),
        });
        console.log(`[MailService] OTP email sent successfully to: ${to}`);
    }
    catch (err) {
        const isTimeout = err?.message?.includes("timed out");
        const isSmtpBlock = err?.code === "ETIMEDOUT" ||
            err?.code === "ECONNREFUSED" ||
            err?.command === "CONN";
        if (isTimeout || isSmtpBlock) {
            console.error("[MailService] SMTP blocked/unreachable. " +
                "Render may be blocking outbound port 587. " +
                "Consider migrating to Resend/SendGrid HTTPS API.\n", err?.message);
            throw new Error("Email delivery failed: SMTP server unreachable. " +
                "Please try again later or contact support.");
        }
        console.error("[MailService] Unexpected email error:", err);
        throw new Error("Email delivery failed. Please try again later.");
    }
}
//# sourceMappingURL=mailService.js.map