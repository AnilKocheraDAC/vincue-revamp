const express = require('express');
const { mockUsers, mockDealerships } = require('../data/mockData');

const router = express.Router();

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get users list (Admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users list
 *       403:
 *         description: Access denied - Admin only
 */
router.get('/', authenticateToken, requireAdmin, (req, res) => {
  try {
    const users = mockUsers
      .filter(user => user.dealershipId === req.user.dealershipId)
      .map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });

    res.json(users);
  } catch (error) {
    console.error('Users list error:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch users', status: 500 }
    });
  }
});

/**
 * @swagger
 * /users/dealership:
 *   get:
 *     summary: Get dealership information
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dealership details
 */
router.get('/dealership', authenticateToken, (req, res) => {
  try {
    const dealership = mockDealerships.find(d => d.id === req.user.dealershipId);
    
    if (!dealership) {
      return res.status(404).json({
        error: { message: 'Dealership not found', status: 404 }
      });
    }

    res.json(dealership);
  } catch (error) {
    console.error('Dealership info error:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch dealership info', status: 500 }
    });
  }
});

// Middleware to authenticate JWT token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      error: { message: 'Access token required', status: 401 }
    });
  }

  try {
    const jwt = require('jsonwebtoken');
    const user = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    req.user = user;
    next();
  } catch (err) {
    return res.status(403).json({
      error: { message: 'Invalid or expired token', status: 403 }
    });
  }
}

// Middleware to require admin role
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      error: { message: 'Access denied - Admin role required', status: 403 }
    });
  }
  next();
}

module.exports = router;