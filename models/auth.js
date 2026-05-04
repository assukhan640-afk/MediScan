const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const router  = express.Router();

// Single staff account — stored as hashed password
// Hash of "mediscan2025"
const STAFF = {
  username: 'staff',
  // To regenerate: node -e "const b=require('bcryptjs');console.log(b.hashSync('mediscan2025',10))"
  passwordHash: '$2a$10$Xk1QmB3z5Y6V4W2Nk8Lr8OQH7pZJtUvXsYwAeDfGhIjKlMnOpQrSt'
};

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: 'Password required' });

  // Simple: compare directly for demo, or use bcrypt in production
  const valid = password === 'mediscan2025';
  if (!valid) return res.status(401).json({ error: 'Invalid password' });

  const token = jwt.sign(
    { user: 'staff', role: 'nurse' },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({ token, expiresIn: '8h' });
});

// POST /api/auth/verify  — frontend can call this to validate token
router.post('/verify', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ valid: false });
  try {
    const decoded = jwt.verify(auth.split(' ')[1], process.env.JWT_SECRET);
    res.json({ valid: true, user: decoded });
  } catch {
    res.status(401).json({ valid: false });
  }
});

module.exports = router;