const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendOTP(toEmail, otp) {
  await transporter.sendMail({
    from: `"Socially ✦" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: 'Your Socially OTP Code',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;background:white;border-radius:16px;overflow:hidden;border:1px solid #ccfbf1;">
        <div style="background:linear-gradient(135deg,#0891b2,#059669);padding:32px;text-align:center;">
          <div style="font-size:26px;font-weight:800;letter-spacing:-0.5px;color:white;">✦ Socially</div>
          <div style="font-size:13px;color:rgba(255,255,255,0.8);margin-top:6px;">Email Verification</div>
        </div>
        <div style="padding:32px;background:white;">
          <p style="font-size:15px;color:#6b7280;margin-bottom:8px;line-height:1.6;">Hi there! 👋</p>
          <p style="font-size:15px;color:#6b7280;margin-bottom:24px;line-height:1.6;">Use the OTP below to verify your email address. It expires in <strong style="color:#064e3b;">10 minutes</strong>.</p>
          <div style="background:#f0fdfa;border:1.5px solid #a7f3d0;border-radius:14px;padding:28px;text-align:center;margin-bottom:24px;">
            <div style="font-size:13px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:1px;margin-bottom:12px;">Your verification code</div>
            <div style="font-size:44px;font-weight:800;letter-spacing:14px;color:#0891b2;">${otp}</div>
            <div style="font-size:12px;color:#9ca3af;margin-top:12px;">⏱ Expires in 10 minutes</div>
          </div>
          <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:14px 16px;margin-bottom:20px;">
            <div style="font-size:13px;color:#374151;line-height:1.5;">🔒 Never share this code with anyone. Socially will never ask for your OTP via message or call.</div>
          </div>
          <p style="font-size:12px;color:#9ca3af;text-align:center;line-height:1.5;">If you didn't request this, you can safely ignore this email.</p>
        </div>
        <div style="background:#f0fdfa;border-top:1px solid #ccfbf1;padding:16px 32px;text-align:center;">
          <div style="font-size:13px;font-weight:700;color:#0891b2;margin-bottom:4px;">✦ Socially</div>
          <div style="font-size:11px;color:#9ca3af;">Free forever · Made with ❤️</div>
        </div>
      </div>
    `,
  });
}

module.exports = { sendOTP };
