import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Send 6-digit OTP email via HTTPS API (Brevo / Resend) for Render Free Tier,
 * or fall back to Gmail SMTP via Nodemailer with strict timeouts.
 */
export const sendOTPEmail = async (email, otp, userName = 'Candidate') => {
  const gmailUser = (process.env.GMAIL_USER || '').trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const brevoApiKey = (process.env.BREVO_API_KEY || '').trim();
  const resendApiKey = (process.env.RESEND_API_KEY || '').trim();

  const subject = `🔑 ${otp} is your Acharya® Gmail Verification Code`;
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; background-color: #09090b; color: #ffffff; padding: 30px; border-radius: 12px; max-width: 500px; margin: 0 auto; border: 1px solid #27272a;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h1 style="font-size: 26px; font-weight: bold; margin: 0; color: #ffffff;">Acharya®</h1>
        <p style="font-size: 13px; color: #a1a1aa; margin-top: 5px;">Personalized Career Advisor & Assessment Portal</p>
      </div>
      <div style="background-color: #18181b; padding: 20px; border-radius: 10px; border: 1px solid #3f3f46; text-align: center;">
        <p style="font-size: 15px; margin-bottom: 10px; color: #e4e4e7;">Hello <strong>${userName}</strong>,</p>
        <p style="font-size: 14px; color: #a1a1aa; margin-bottom: 20px;">Your 6-digit Gmail verification code for Acharya account registration is:</p>
        <div style="font-size: 32px; font-weight: 800; letter-spacing: 6px; background-color: #000000; color: #ffffff; padding: 15px 25px; border-radius: 8px; display: inline-block; border: 1px solid #52525b;">
          ${otp}
        </div>
        <p style="font-size: 12px; color: #71717a; margin-top: 20px;">This OTP will expire in 5 minutes. If you did not request this, please ignore this email.</p>
      </div>
      <p style="font-size: 11px; text-align: center; color: #52525b; margin-top: 20px;">© 2026 Acharya® Adaptive Response Interface Agent.</p>
    </div>
  `;

  // 1. Brevo HTTPS API (works on Render Free Tier where SMTP ports are blocked)
  if (brevoApiKey) {
    try {
      const senderEmail = (process.env.EMAIL_FROM || gmailUser).trim();
      if (!senderEmail) {
        return { success: false, error: 'EMAIL_FROM or GMAIL_USER must be set when using BREVO_API_KEY.' };
      }

      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': brevoApiKey,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: 'Acharya® Verification', email: senderEmail },
          to: [{ email, name: userName }],
          subject,
          htmlContent,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Brevo HTTP ${response.status}`);
      }

      console.log(`  ➜  OTP email successfully sent via Brevo API to ${email}`);
      return { success: true, mode: 'brevo' };
    } catch (err) {
      const detail = err.cause ? `${err.message} (${err.cause.code || err.cause.message})` : err.message;
      console.error(`  ➜  Brevo API Error:`, detail);
      return { success: false, error: detail };
    }
  }

  // 2. Resend HTTPS API (works on Render Free Tier)
  if (resendApiKey) {
    try {
      const senderEmail = (process.env.EMAIL_FROM || 'Acharya® Verification <onboarding@resend.dev>').trim();
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: senderEmail,
          to: [email],
          subject,
          html: htmlContent,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Resend HTTP ${response.status}`);
      }

      console.log(`  ➜  OTP email successfully sent via Resend API to ${email}`);
      return { success: true, mode: 'resend' };
    } catch (err) {
      console.error(`  ➜  Resend API Error:`, err.message);
      return { success: false, error: err.message };
    }
  }

  // 3. Fallback: Gmail SMTP via Nodemailer with strict timeouts
  if (!gmailUser || !gmailPass) {
    return {
      success: false,
      error: 'Email service is not configured. Set BREVO_API_KEY, RESEND_API_KEY, or GMAIL_USER/GMAIL_APP_PASSWORD.',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const mailOptions = {
      from: `"Acharya® Verification" <${gmailUser}>`,
      to: email,
      subject,
      html: htmlContent,
    };

    await transporter.sendMail(mailOptions);
    console.log(`  ➜  Gmail OTP email successfully sent to ${email}`);
    return { success: true, mode: 'smtp' };
  } catch (err) {
    console.error(`  ➜  Nodemailer SMTP Error:`, err.message);
    return { success: false, error: err.message };
  }
};
