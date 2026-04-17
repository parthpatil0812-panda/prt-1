// Simple admin authentication middleware
const adminAuth = (req, res, next) => {
  const adminSecret = req.headers['x-admin-secret'];
  const expectedSecret = process.env.ADMIN_SECRET || 'admin-secret';

  if (!adminSecret || adminSecret !== expectedSecret) {
    return res.status(403).json({ error: 'Unauthorized: Invalid admin key' });
  }

  next();
};

export default adminAuth;
