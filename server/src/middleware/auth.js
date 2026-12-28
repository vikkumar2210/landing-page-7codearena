import jwt from 'jsonwebtoken';

const getSecret = () => process.env.JWT_SECRET || '7codearena_dev_jwt_secret_2026_change_in_prod';

export const signToken = (payload) =>
  jwt.sign(payload, getSecret(), { expiresIn: '7d' });

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }
  try {
    req.user = jwt.verify(token, getSecret());
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session token.' });
  }
};
