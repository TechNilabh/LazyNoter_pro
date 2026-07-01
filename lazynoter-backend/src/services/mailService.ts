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
// Neo-Brutalist OTP Email Template
// Brand tokens: #F9F9F7 bone canvas · #111111 hard border · #6366F1 violet accent
// Mascot team: Nappy (purple) · Wakey (mustard yellow) · Drowsy (deep blue)
// ---------------------------------------------------------------------------
function buildOtpEmailHtml(code: string): string {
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
            <td style="padding:28px 32px 0;border-bottom:2.5px solid #111111;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>

                  <!-- NAPPY — purple, sleeping mask -->
                  <td width="33%" align="center" valign="bottom" style="padding-bottom:16px;">
                    <table cellpadding="0" cellspacing="0" align="center">
                      <!-- Ears -->
                      <tr>
                        <td>
                          <table cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="18" height="12"
                                style="background:#8B5CF6;border:2px solid #111111;
                                  border-radius:8px 8px 0 0;"></td>
                              <td width="12"></td>
                              <td width="18" height="12"
                                style="background:#8B5CF6;border:2px solid #111111;
                                  border-radius:8px 8px 0 0;"></td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td>
                          <table width="64" cellpadding="0" cellspacing="0"
                            style="background:#8B5CF6;border:2.5px solid #111111;
                              box-shadow:3px 3px 0 #111111;">
                            <!-- Sleeping mask band -->
                            <tr>
                              <td height="18" style="background:#111111;"></td>
                            </tr>
                            <!-- Body bottom -->
                            <tr>
                              <td height="30" style="background:#8B5CF6;"></td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:8px 0 0;font-size:9px;font-weight:800;
                      text-transform:uppercase;letter-spacing:1.5px;color:#111111;">Nappy</p>
                  </td>

                  <!-- WAKEY — mustard yellow, antennae -->
                  <td width="33%" align="center" valign="bottom" style="padding-bottom:16px;">
                    <table cellpadding="0" cellspacing="0" align="center">
                      <!-- Antennae -->
                      <tr>
                        <td>
                          <table cellpadding="0" cellspacing="0">
                            <tr>
                              <td align="center">
                                <!-- Left antenna -->
                                <table cellpadding="0" cellspacing="0"
                                  style="display:inline-table;margin-right:16px;">
                                  <tr>
                                    <td align="center">
                                      <div style="width:8px;height:8px;background:#E5C517;
                                        border:2px solid #111111;border-radius:50%;"></div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td align="center">
                                      <div style="width:2px;height:10px;background:#111111;
                                        margin:0 auto;"></div>
                                    </td>
                                  </tr>
                                </table>
                                <!-- Right antenna -->
                                <table cellpadding="0" cellspacing="0"
                                  style="display:inline-table;">
                                  <tr>
                                    <td align="center">
                                      <div style="width:8px;height:8px;background:#E5C517;
                                        border:2px solid #111111;border-radius:50%;"></div>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td align="center">
                                      <div style="width:2px;height:10px;background:#111111;
                                        margin:0 auto;"></div>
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
                          <table width="64" cellpadding="0" cellspacing="0"
                            style="background:#E5C517;border:2.5px solid #111111;
                              box-shadow:3px 3px 0 #111111;">
                            <!-- Eyes row -->
                            <tr>
                              <td style="padding:10px 10px 4px;text-align:center;">
                                <span style="display:inline-block;width:10px;height:10px;
                                  background:#111111;border-radius:50%;margin:0 4px;"></span>
                                <span style="display:inline-block;width:10px;height:10px;
                                  background:#111111;border-radius:50%;margin:0 4px;"></span>
                              </td>
                            </tr>
                            <!-- Body bottom -->
                            <tr>
                              <td height="22" style="background:#E5C517;"></td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:8px 0 0;font-size:9px;font-weight:800;
                      text-transform:uppercase;letter-spacing:1.5px;color:#111111;">Wakey</p>
                  </td>

                  <!-- DROWSY — deep blue, dreamy Z's -->
                  <td width="33%" align="center" valign="bottom" style="padding-bottom:16px;">
                    <table cellpadding="0" cellspacing="0" align="center">
                      <!-- Z cloud -->
                      <tr>
                        <td style="padding-bottom:4px;text-align:right;padding-right:4px;">
                          <span style="font-size:14px;font-weight:900;color:#3B82F6;
                            letter-spacing:-1px;">Zzz</span>
                        </td>
                      </tr>
                      <!-- Body -->
                      <tr>
                        <td>
                          <table width="64" cellpadding="0" cellspacing="0"
                            style="background:#2563EB;border:2.5px solid #111111;
                              box-shadow:3px 3px 0 #111111;">
                            <!-- Half-closed eyes (drowsy slits) -->
                            <tr>
                              <td style="padding:12px 10px 4px;text-align:center;">
                                <span style="display:inline-block;width:14px;height:4px;
                                  background:#111111;border-radius:2px;margin:0 3px;"></span>
                                <span style="display:inline-block;width:14px;height:4px;
                                  background:#111111;border-radius:2px;margin:0 3px;"></span>
                              </td>
                            </tr>
                            <!-- Body bottom -->
                            <tr>
                              <td height="22" style="background:#2563EB;"></td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                    <p style="margin:8px 0 0;font-size:9px;font-weight:800;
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
    subject: `${code} — Your LazyNoter Verification Code`,
    text: `Your LazyNoter verification code is: ${code}\n\nThis code expires in 10 minutes.\n\nIf you did not request this, please ignore this email.`,
    html: buildOtpEmailHtml(code),
  });

  console.log(`[MailService] OTP email sent successfully to: ${to}`);
}
