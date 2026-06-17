const nodemailer = require('nodemailer');

exports.notify = async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).send('');
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    return res.status(503).json({ error: 'Email not configured' });
  }

  const { name, email, phone, experience, message } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const lines = [
    `Name:       ${name}`,
    `Email:      ${email}`,
    phone       ? `Phone:      ${phone}`      : null,
    experience  ? `Background: ${experience}` : null,
    message     ? `Message:    ${message}`    : null,
  ].filter(Boolean).join('\n');

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: { user: emailUser, pass: emailPass },
    });

    await transporter.sendMail({
      from: `"Cilles G4D" <${emailUser}>`,
      to: 'walldavid@gmail.com',
      replyTo: email,
      subject: `Cilles G4D: New Enquiry — ${name}`,
      text: `New sign-up enquiry from the Cilles G4D website:\n\n${lines}`,
    });

    res.json({ success: true });
  } catch (err) {
    console.error('[notify] Email error:', err.message);
    res.status(500).json({ error: 'Failed to send email' });
  }
};
