// Generate 6-digit code
const generateCode = () => crypto.randomInt(100000, 999999).toString();

app.post('/send-code', (req, res) => {
  const { email } = req.body;

  const now = Date.now();
  const user = userStore[email] || {};

  if (user.banUntil && now < user.banUntil) {
    const remaining = Math.ceil((user.banUntil - now) / 1000);
    return res.status(403).json({ message: `You're banned. Try again in ${remaining}s.` });
  }

  const code = generateCode();

  userStore[email] = {
    code,
    expiresAt: now + 2 * 60 * 1000, // 2 minutes
    failedAttempts: 0,
    banUntil: null,
  };

  console.log(`Verification code for ${email}: ${code}`); // Simulate sending email
  res.json({ message: 'Verification code sent.' });
});

app.post('/verify-code', (req, res) => {
  const { email, code } = req.body;

  const user = userStore[email];
  const now = Date.now();

  if (!user) return res.status(400).json({ message: 'No code sent to this email.' });

  if (user.banUntil && now < user.banUntil) {
    const remaining = Math.ceil((user.banUntil - now) / 1000);
    return res.status(403).json({ message: `You're banned. Try again in ${remaining}s.` });
  }

  if (now > user.expiresAt) {
    return res.status(400).json({ message: 'Code expired. Please request a new one.' });
  }

  if (code === user.code) {
    delete userStore[email]; // Success — clear the record
    return res.json({ message: 'Email verified successfully.' });
  }

  user.failedAttempts += 1;

  if (user.failedAttempts >= 5) {
    user.banUntil = now + 5 * 60 * 1000; // Ban for 5 minutes
    user.failedAttempts = 0; // Reset failed attempts after ban starts
    return res.status(403).json({ message: 'Too many failed attempts. Banned for 5 minutes.' });
  }

  res.status(400).json({ message: `Invalid code. ${5 - user.failedAttempts} attempts left.` });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});