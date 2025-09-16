const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { executeQuery } = require('../config/database');

const router = express.Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin@randycurnow.com
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                 user:
 *                   type: object
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Find user in database
    const userQuery = `
      SELECT u.*, d.name as dealershipName 
      FROM Users u 
      LEFT JOIN Dealerships d ON u.dealershipId = d.id 
      WHERE u.username = @username AND u.isActive = 1
    `;
    
    const userResult = await executeQuery(userQuery, { username });
    
    if (!userResult.recordset || userResult.recordset.length === 0) {
      return res.status(401).json({ 
        error: { message: 'Invalid credentials', status: 401 } 
      });
    }

    const user = userResult.recordset[0];

    // For demo purposes, accept these passwords (in real app, compare with passwordHash):
    // admin@randycurnow.com -> admin123
    // sales@randycurnow.com -> sales123
    // manager@randycurnow.com -> manager123
    const validPasswords = {
      'admin@randycurnow.com': 'admin123',
      'sales@randycurnow.com': 'sales123',
      'manager@randycurnow.com': 'manager123',
      'curtis.martin@randycurnow.com': 'admin123',
      'anil.kochera@randycurnow.com': 'admin123',
      'chris.sapp@randycurnow.com': 'admin123'
    };

    // In production, use: const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    const isValidPassword = validPasswords[username] === password;

    if (!isValidPassword) {
      return res.status(401).json({ 
        error: { message: 'Invalid credentials', status: 401 } 
      });
    }

    // Update last login
    await executeQuery(
      'UPDATE Users SET lastLoginAt = GETDATE() WHERE id = @userId',
      { userId: user.id }
    );

    // Record login activity in RealtimeActivity table
    try {
      await executeQuery(
        `INSERT INTO RealtimeActivity (dealershipId, userId, action, target, activityType, timestamp) 
         VALUES (@dealershipId, @userId, 'logged in', NULL, 'login', GETDATE())`,
        { 
          dealershipId: user.dealershipId, 
          userId: user.id 
        }
      );
      console.log(`✅ Login activity recorded for user: ${user.firstName} ${user.lastName}`);
    } catch (activityError) {
      console.error('❌ Failed to record login activity:', activityError);
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        role: user.role,
        dealershipId: user.dealershipId 
      },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    // Return user data without password
    const { passwordHash, ...userWithoutPassword } = user;

    res.json({
      token,
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: { message: 'Internal server error', status: 500 }
    });
  }
});

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *       401:
 *         description: Unauthorized
 */
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const userQuery = `
      SELECT id, firstName, lastName, email, role, isActive, lastLoginAt, createdAt, dealershipId
      FROM Users 
      WHERE id = @userId AND dealershipId = @dealershipId
    `;
    
    const result = await executeQuery(userQuery, { 
      userId: req.user.userId,
      dealershipId: req.user.dealershipId 
    });
    
    if (result.recordset.length === 0) {
      return res.status(404).json({
        error: { message: 'User not found', status: 404 }
      });
    }
    
    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({
      error: { message: 'Failed to get user profile', status: 500 }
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

  jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret', (err, user) => {
    if (err) {
      return res.status(403).json({
        error: { message: 'Invalid or expired token', status: 403 }
      });
    }
    req.user = user;
    next();
  });
}

module.exports = router;