const express = require('express');
const { executeQuery } = require('../config/database');
const { mockInventory, mockUsers, mockDashboardData } = require('../data/mockData');

const router = express.Router();

/**
 * @swagger
 * /search:
 *   get:
 *     summary: Global search across vehicles, users, and activities
 *     tags: [Search]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 2
 *         description: Search query (minimum 2 characters)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Maximum results per category
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 vehicles:
 *                   type: array
 *                 users:
 *                   type: array
 *                 activities:
 *                   type: array
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { q: query, limit = 10 } = req.query;
    const { dealershipId } = req.user;

    if (!query || query.length < 2) {
      return res.status(400).json({
        error: { message: 'Query must be at least 2 characters', status: 400 }
      });
    }

    const searchTerm = query.toLowerCase();
    const results = {};

    // Search vehicles in mock data
    const vehicleResults = mockInventory
      .filter(vehicle => 
        vehicle.dealershipId === dealershipId &&
        (
          vehicle.make.toLowerCase().includes(searchTerm) ||
          vehicle.model.toLowerCase().includes(searchTerm) ||
          vehicle.trim.toLowerCase().includes(searchTerm) ||
          vehicle.color.toLowerCase().includes(searchTerm) ||
          vehicle.vin.toLowerCase().includes(searchTerm) ||
          vehicle.year.toString().includes(searchTerm)
        )
      )
      .sort((a, b) => {
        // Prioritize exact matches
        const aExact = a.make.toLowerCase().includes(searchTerm) || a.model.toLowerCase().includes(searchTerm);
        const bExact = b.make.toLowerCase().includes(searchTerm) || b.model.toLowerCase().includes(searchTerm);
        if (aExact && !bExact) return -1;
        if (!aExact && bExact) return 1;
        return b.year - a.year; // Then by year desc
      })
      .slice(0, parseInt(limit));

    results.vehicles = vehicleResults;

    // Search users (only if admin or manager)
    if (req.user.role === 'admin' || req.user.role === 'manager') {
      const userResults = mockUsers
        .filter(user => 
          user.dealershipId === dealershipId &&
          (
            user.firstName.toLowerCase().includes(searchTerm) ||
            user.lastName.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.role.toLowerCase().includes(searchTerm)
          )
        )
        .sort((a, b) => {
          // Prioritize name matches
          const aNameMatch = a.firstName.toLowerCase().includes(searchTerm) || a.lastName.toLowerCase().includes(searchTerm);
          const bNameMatch = b.firstName.toLowerCase().includes(searchTerm) || b.lastName.toLowerCase().includes(searchTerm);
          if (aNameMatch && !bNameMatch) return -1;
          if (!aNameMatch && bNameMatch) return 1;
          return a.firstName.localeCompare(b.firstName);
        })
        .slice(0, parseInt(limit));

      results.users = userResults;
    } else {
      results.users = [];
    }

    // Search activities in mock data
    const activityResults = mockDashboardData.realtimeActivity
      .filter(activity => 
        activity.action.toLowerCase().includes(searchTerm) ||
        activity.target.toLowerCase().includes(searchTerm) ||
        activity.user.toLowerCase().includes(searchTerm)
      )
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, parseInt(limit));

    results.activities = activityResults;

    res.json(results);

  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      error: { message: 'Search failed', status: 500 }
    });
  }
});

/**
 * @swagger
 * /search/suggestions:
 *   get:
 *     summary: Get search suggestions
 *     tags: [Search]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 1
 *         description: Partial search query
 *     responses:
 *       200:
 *         description: Search suggestions
 */
router.get('/suggestions', authenticateToken, async (req, res) => {
  try {
    const { q: query } = req.query;
    const { dealershipId } = req.user;

    if (!query || query.length < 1) {
      return res.json([]);
    }

    const searchTerm = `${query}%`;
    
    // Get suggestions from different sources
    const suggestionsQuery = `
      SELECT DISTINCT suggestion, category FROM (
        SELECT TOP 5 make as suggestion, 'Make' as category
        FROM Inventory 
        WHERE dealershipId = @dealershipId AND make LIKE @searchTerm
        
        UNION ALL
        
        SELECT TOP 5 model as suggestion, 'Model' as category
        FROM Inventory 
        WHERE dealershipId = @dealershipId AND model LIKE @searchTerm
        
        UNION ALL
        
        SELECT TOP 5 CAST(year AS NVARCHAR) as suggestion, 'Year' as category
        FROM Inventory 
        WHERE dealershipId = @dealershipId AND CAST(year AS NVARCHAR) LIKE @searchTerm
        
        UNION ALL
        
        SELECT TOP 3 firstName + ' ' + lastName as suggestion, 'User' as category
        FROM Users 
        WHERE dealershipId = @dealershipId 
          AND (firstName LIKE @searchTerm OR lastName LIKE @searchTerm)
          AND (@userRole = 'admin' OR @userRole = 'manager')
      ) combined
      ORDER BY category, suggestion
    `;

    const suggestions = await executeQuery(suggestionsQuery, { 
      dealershipId, 
      searchTerm,
      userRole: req.user.role
    });

    res.json(suggestions.recordset);

  } catch (error) {
    console.error('Suggestions error:', error);
    res.status(500).json({
      error: { message: 'Failed to get suggestions', status: 500 }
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

module.exports = router;
