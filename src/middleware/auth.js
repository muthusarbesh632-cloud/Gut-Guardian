const jwt = require('jsonwebtoken');
module.exports = function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'Authorization token required' });
  try { req.user = { id: jwt.verify(token, process.env.JWT_SECRET).sub }; next(); }
  catch { return res.status(401).json({ error: 'Invalid or expired token' }); }
};
