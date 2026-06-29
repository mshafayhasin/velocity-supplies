import nodemailer from "nodemailer";

let transporter = null;

/**
 * Lazily creates (and caches) the Nodemailer transporter.
 * If SMTP env vars aren't set, email sending is silently skipped
 * so the API still works even before email is configured.
 */
function getTransporter() {
  if (transporter) return transporter;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn(
      "[email] SMTP env vars not fully set — email notifications are disabled."
    );
    return null;
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: String(process.env.SMTP_SECURE || "true") === "true",
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  return transporter;
}

/**
 * Sends a notification email. Never throws — logs and continues,
 * so a failed email never breaks the contact/RFQ submission itself.
 */
export async function sendNotificationEmail({ subject, html }) {
  try {
    const t = getTransporter();
    if (!t) return;

    const to = process.env.NOTIFY_EMAIL_TO || process.env.SMTP_USER;

    await t.sendMail({
      from: `"Velocity Supplies Website" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    console.log(`[email] Notification sent: ${subject}`);
  } catch (err) {
    console.error("[email] Failed to send notification:", err.message);
  }
}
