import jwt from 'jsonwebtoken';

export const optionalAuth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return next();
  const token = header.replace('Bearer ', '');
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
  } catch (err) {
    // ignore invalid tokens for now; future enforcement can reject
  }
  next();
};

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(401).json({ message: 'Authorization required' });
  }
  const token = header.replace('Bearer ', '');
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

