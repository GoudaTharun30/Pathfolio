const { getAuth } = require('@clerk/express');
const jwt = require('jsonwebtoken');
const env = require('../config/environment');
const { getDbState } = require('../config/database');
const User = require('../models/User');

/**
 * Optional Authentication Middleware.
 * Attaches req.user if a valid Clerk or JWT token is present,
 * otherwise proceeds as guest (req.user = null) without returning 401.
 */
const optionalAuth = async (req, res, next) => {
  req.user = null;
  try {
    try {
      const { userId } = getAuth(req);
      if (userId) {
        req.user = { id: userId };
        return next();
      }
    } catch {
      // Ignore Clerk parse error for guests
    }

    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      try {
        const decoded = jwt.verify(token, env.JWT_SECRET);
        if (decoded && decoded.userId) {
          const { useMemoryStore, memoryStore } = getDbState();
          if (useMemoryStore) {
            const user = memoryStore.users.find(u => u._id.toString() === decoded.userId.toString());
            req.user = {
              id: decoded.userId.toString(),
              name: user ? user.name : 'User',
              email: user ? user.email : ''
            };
          } else {
            const user = await User.findById(decoded.userId).select('-password');
            req.user = {
              id: decoded.userId.toString(),
              name: user ? user.name : 'User',
              email: user ? user.email : ''
            };
          }
        }
      } catch {
        // Invalid/expired token on public route -> treat as guest
      }
    }
  } catch {
    req.user = null;
  }
  return next();
};

module.exports = optionalAuth;
