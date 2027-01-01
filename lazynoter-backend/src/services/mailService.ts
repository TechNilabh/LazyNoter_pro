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

export class EmailDeliveryError extends Error {
  constructor(readonly reason: number | "configuration" | "recipient" | "network" | "invalid_response") {
    super("Email delivery failed");
  }
}

export function isMailbox(value: unknown): value is string {
  if (typeof value !== "string" || /[\r\n]/.test(value)) return false;
  const address = value.trim();
  return address.length <= 254 && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(address);
}

// Validate at send time so missing mail settings don't disable OAuth or /health.
function emailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const sender = process.env.EMAIL_FROM?.trim() ?? "";
  const named = /^[^<>\r\n]+<([^<>]+)>$/.exec(sender);
  if (!apiKey || /\s/.test(apiKey) || !isMailbox(named?.[1] ?? sender)) {
    throw new EmailDeliveryError("configuration");
  }
  return { apiKey, from: named ? sender : `LazyNoter <${sender}>` };
}

type EmailMessage = { to: string; subject: string; html: string };

async function sendEmail({ to, subject, html }: EmailMessage, idempotencyKey: string): Promise<void> {
  if (!isMailbox(to)) throw new EmailDeliveryError("recipient");
  const { apiKey, from } = emailConfig();
  const body = JSON.stringify({ from, to: [to.trim()], subject, html });
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    "User-Agent": "LazyNoter/1.0",
    "Idempotency-Key": idempotencyKey,
  };

  // Retry once with identical content and key. Never expose provider error bodies.
  for (let attempt = 0; attempt < 2; attempt++) {
    let delay = 300;
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST", headers, body, redirect: "error", signal: AbortSignal.timeout(7_000),
      });
      if (response.ok) {
        const result = await response.json() as { id?: unknown } | null;
        if (typeof result?.id !== "string" || !result.id.trim()) {
          throw new EmailDeliveryError("invalid_response");
        }
        return;
      }

      const { status } = response;
      await response.body?.cancel().catch(() => {});
      const retryAfter = response.headers.get("retry-after");
      if (retryAfter !== null) delay = Number(retryAfter) * 1000;
      const transient = status >= 500 || (status === 429 && retryAfter !== null);
      if (attempt || !transient || !Number.isFinite(delay) || delay < 0 || delay > 1000) {
        throw new EmailDeliveryError(status);
      }
    } catch (error) {
      if (error instanceof EmailDeliveryError) throw error;
      if (error instanceof SyntaxError) throw new EmailDeliveryError("invalid_response");
      if (attempt) throw new EmailDeliveryError("network");
    }
    await new Promise(resolve => setTimeout(resolve, delay));
  }
}

export async function sendOtpEmail(to: string, code: string, recordId: string): Promise<void> {
  await sendEmail({
    to,
    subject: "Your LazyNoter verification code",
    html: buildOtpEmailHtml(code),
  }, `otp/${recordId}`);
}
