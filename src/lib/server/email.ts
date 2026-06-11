import { Resend } from 'resend';
import { env } from '$env/dynamic/private';

function getResend() {
	return new Resend(env.RESEND_API_KEY);
}

const FROM = env.EMAIL_FROM ?? 'Better Svelte <noreply@example.com>';

function emailWrapper(content: string): string {
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Better Svelte</title>
</head>
<body style="margin:0;padding:0;background-color:#0a0d14;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color:#0a0d14;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:560px;">

          <!-- Logo -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <div style="display:inline-flex;align-items:center;gap:10px;">
                <div style="width:36px;height:36px;background:linear-gradient(135deg,#3b82f6,#6366f1);border-radius:8px;display:inline-block;vertical-align:middle;"></div>
                <span style="font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.3px;vertical-align:middle;">Better Svelte</span>
              </div>
            </td>
          </tr>

          <!-- Card -->
          <tr>
            <td style="background-color:#111827;border:1px solid #1f2937;border-radius:16px;padding:40px 40px 36px;box-shadow:0 4px 32px rgba(0,0,0,0.4);">
              ${content}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding-top:28px;">
              <p style="margin:0;font-size:12px;color:#4b5563;line-height:1.6;">
                You're receiving this email from Better Svelte.<br/>
                If you have questions, contact us at <a href="mailto:support@example.com" style="color:#6b7280;text-decoration:none;">support@example.com</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendOTPEmail(email: string, otp: string) {
	const content = `
    <div style="text-align:center;margin-bottom:28px;">
      <div style="width:56px;height:56px;background:linear-gradient(135deg,rgba(59,130,246,0.15),rgba(99,102,241,0.15));border:1px solid rgba(99,102,241,0.3);border-radius:14px;display:inline-flex;align-items:center;justify-content:center;">
        <span style="font-size:26px;line-height:56px;display:block;">&#128274;</span>
      </div>
    </div>

    <h1 style="margin:0 0 12px;font-size:22px;font-weight:700;color:#f9fafb;text-align:center;letter-spacing:-0.3px;">Your verification code</h1>
    <p style="margin:0 0 32px;font-size:15px;color:#9ca3af;text-align:center;line-height:1.6;">
      Enter this code to verify your account.
    </p>

    <div style="background-color:#0f172a;border:1px solid #1f2937;border-radius:12px;padding:28px;text-align:center;margin-bottom:32px;">
      <span style="font-size:42px;font-weight:700;letter-spacing:0.35em;color:#f9fafb;font-family:ui-monospace,monospace;">${otp}</span>
    </div>

    <div style="border-top:1px solid #1f2937;margin-bottom:24px;"></div>

    <p style="margin:0;font-size:13px;color:#6b7280;text-align:center;line-height:1.6;">
      This code expires in <strong style="color:#9ca3af;">10 minutes</strong>.<br/>
      If you didn't create an account, you can safely ignore this email.
    </p>
  `;

	await getResend().emails.send({
		from: FROM,
		to: email,
		subject: 'Your verification code',
		html: emailWrapper(content)
	});
}

export async function sendVerificationEmail(email: string, url: string) {
	const content = `
    <!-- Icon -->
    <div style="text-align:center;margin-bottom:28px;">
      <div style="width:56px;height:56px;background:linear-gradient(135deg,rgba(59,130,246,0.15),rgba(99,102,241,0.15));border:1px solid rgba(99,102,241,0.3);border-radius:14px;display:inline-flex;align-items:center;justify-content:center;">
        <span style="font-size:26px;line-height:56px;display:block;">&#9993;</span>
      </div>
    </div>

    <!-- Heading -->
    <h1 style="margin:0 0 12px;font-size:22px;font-weight:700;color:#f9fafb;text-align:center;letter-spacing:-0.3px;">Verify your email address</h1>
    <p style="margin:0 0 32px;font-size:15px;color:#9ca3af;text-align:center;line-height:1.6;">
      Thanks for signing up. Click the button below to verify your email and activate your account.
    </p>

    <!-- CTA Button -->
    <div style="text-align:center;margin-bottom:32px;">
      <a href="${url}" style="display:inline-block;background:linear-gradient(135deg,#3b82f6,#6366f1);color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:14px 36px;border-radius:10px;letter-spacing:0.1px;">
        Verify Email Address
      </a>
    </div>

    <!-- Divider -->
    <div style="border-top:1px solid #1f2937;margin-bottom:24px;"></div>

    <!-- Fine print -->
    <p style="margin:0;font-size:13px;color:#6b7280;text-align:center;line-height:1.6;">
      This link expires in <strong style="color:#9ca3af;">24 hours</strong>.<br/>
      If you didn't create an account, you can safely ignore this email.
    </p>
  `;

	await getResend().emails.send({
		from: FROM,
		to: email,
		subject: 'Verify your account',
		html: emailWrapper(content)
	});
}

export async function sendInvitationEmail(
	email: string,
	inviterName: string,
	orgName: string,
	inviteUrl: string
) {
	const content = `
    <!-- Icon -->
    <div style="text-align:center;margin-bottom:28px;">
      <div style="width:56px;height:56px;background:linear-gradient(135deg,rgba(59,130,246,0.15),rgba(99,102,241,0.15));border:1px solid rgba(99,102,241,0.3);border-radius:14px;display:inline-flex;align-items:center;justify-content:center;">
        <span style="font-size:26px;line-height:56px;display:block;">&#128101;</span>
      </div>
    </div>

    <!-- Heading -->
    <h1 style="margin:0 0 12px;font-size:22px;font-weight:700;color:#f9fafb;text-align:center;letter-spacing:-0.3px;">You've been invited</h1>
    <p style="margin:0 0 28px;font-size:15px;color:#9ca3af;text-align:center;line-height:1.6;">
      <strong style="color:#e5e7eb;">${inviterName}</strong> has invited you to join their organization on Better Svelte.
    </p>

    <!-- Org badge -->
    <div style="background-color:#0f172a;border:1px solid #1f2937;border-radius:10px;padding:16px 20px;margin-bottom:32px;text-align:center;">
      <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Organization</p>
      <p style="margin:0;font-size:18px;font-weight:700;color:#f9fafb;">${orgName}</p>
    </div>

    <!-- CTA Button -->
    <div style="text-align:center;margin-bottom:32px;">
      <a href="${inviteUrl}" style="display:inline-block;background:linear-gradient(135deg,#3b82f6,#6366f1);color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:14px 36px;border-radius:10px;letter-spacing:0.1px;">
        Accept Invitation
      </a>
    </div>

    <!-- Divider -->
    <div style="border-top:1px solid #1f2937;margin-bottom:24px;"></div>

    <!-- Fine print -->
    <p style="margin:0;font-size:13px;color:#6b7280;text-align:center;line-height:1.6;">
      This invitation expires in <strong style="color:#9ca3af;">48 hours</strong>.<br/>
      If you weren't expecting this invitation, you can safely ignore this email.
    </p>
  `;

	await getResend().emails.send({
		from: FROM,
		to: email,
		subject: `${inviterName} invited you to join ${orgName}`,
		html: emailWrapper(content)
	});
}
