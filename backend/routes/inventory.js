const express = require('express');
const { mockInventory } = require('../data/mockData');

const router = express.Router();

/**
 * @swagger
 * /inventory:
 *   get:
 *     summary: Get inventory list
 *     tags: [Inventory]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [available, sold, pending]
 *     responses:
 *       200:
 *         description: Inventory list
 */
router.get('/', authenticateToken, (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    let filteredInventory = mockInventory.filter(item => 
      item.dealershipId === req.user.dealershipId
    );

    if (status) {
      filteredInventory = filteredInventory.filter(item => item.status === status);
    }

    // Role-based data filtering
    if (req.user.role === 'team_member') {
      // Hide cost information for team members
      filteredInventory = filteredInventory.map(item => {
        const { cost, ...itemWithoutCost } = item;
        return itemWithoutCost;
      });
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedInventory = filteredInventory.slice(startIndex, endIndex);

    res.json({
      data: paginatedInventory,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: filteredInventory.length,
        pages: Math.ceil(filteredInventory.length / limit)
      }
    });
  } catch (error) {
    console.error('Inventory error:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch inventory', status: 500 }
    });
  }
});

/**
 * @swagger
 * /inventory/{id}:
 *   get:
 *     summary: Get vehicle details
 *     tags: [Inventory]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Vehicle details
 *       404:
 *         description: Vehicle not found
 */
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const vehicleId = parseInt(req.params.id);
    let vehicle = mockInventory.find(item => 
      item.id === vehicleId && item.dealershipId === req.user.dealershipId
    );

    if (!vehicle) {
      return res.status(404).json({
        error: { message: 'Vehicle not found', status: 404 }
      });
    }

    // Role-based data filtering
    if (req.user.role === 'team_member') {
      const { cost, ...vehicleWithoutCost } = vehicle;
      vehicle = vehicleWithoutCost;
    }

    res.json(vehicle);
  } catch (error) {
    console.error('Vehicle details error:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch vehicle details', status: 500 }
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