const jwt = require('jsonwebtoken');
const env = require('../config/env');
const prisma = require('../config/database');

async function authenticate(req, res, next) {
  try {
    const token = req.cookies?.fitzone_access;
    if (!token) return res.status(401).json({ success: false, message: 'Authentication required.' });

    const payload = jwt.verify(token, env.jwtSecret);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || !user.isActive) {
      return res.status(401).json({ success: false, message: 'Account is unavailable.' });
    }

    req.user = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    };
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired session.' });
  }
}

module.exports = authenticate;
