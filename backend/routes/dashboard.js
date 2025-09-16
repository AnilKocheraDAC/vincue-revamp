const express = require('express');
const { executeQuery } = require('../config/database');

const router = express.Router();

/**
 * @swagger
 * /dashboard/overview:
 *   get:
 *     summary: Get dashboard overview data
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 inventoryPerformance:
 *                   type: object
 *                 acquisition:
 *                   type: object
 *                 sales:
 *                   type: object
 *                 operations:
 *                   type: object
 *                 realtimeActivity:
 *                   type: array
 */
router.get('/overview', authenticateToken, async (req, res) => {
  try {
    const { dealershipId } = req.user;

    // Get inventory performance metrics
    const inventoryQuery = `
      SELECT 
        usedTurn, usedTurnTrend, inventoryAge, inventoryAgeTrend,
        priceToMarket, priceToMarketTrend, daysToSale, daysToSaleTrend,
        frontlineDays, avgInvestment
      FROM DashboardMetrics 
      WHERE dealershipId = @dealershipId AND metricDate = CAST(GETDATE() AS DATE)
    `;
    const inventoryResult = await executeQuery(inventoryQuery, { dealershipId });
    const inventoryMetrics = inventoryResult.recordset[0] || {};

    // Get acquisition data
    const acquisitionQuery = `
      SELECT source, COUNT(*) as count 
      FROM Acquisitions 
      WHERE dealershipId = @dealershipId 
        AND acquisitionDate >= DATEADD(MONTH, -1, CAST(GETDATE() AS DATE))
      GROUP BY source
    `;
    const acquisitionResult = await executeQuery(acquisitionQuery, { dealershipId });
    
    // Transform acquisition data
    const acquisition = {
      retail: acquisitionResult.recordset.find(a => a.source === 'retail')?.count || 0,
      finance: acquisitionResult.recordset.find(a => a.source === 'finance')?.count || 0,
      service: acquisitionResult.recordset.find(a => a.source === 'service')?.count || 0,
      network: acquisitionResult.recordset.find(a => a.source === 'network')?.count || 0
    };

    // Get sales data
    const salesQuery = `
      SELECT 
        COUNT(CASE WHEN status = 'closed' THEN 1 END) as totalClosed,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as dealsPending,
        COUNT(*) as totalDeals
      FROM SalesData 
      WHERE dealershipId = @dealershipId 
        AND saleDate >= DATEADD(MONTH, -1, CAST(GETDATE() AS DATE))
    `;
    const salesResult = await executeQuery(salesQuery, { dealershipId });
    const salesData = salesResult.recordset[0] || {};

    // Get realtime activity (increased to show more items)
    const activityQuery = `
      SELECT TOP 25 
        u.firstName + ' ' + u.lastName as userName,
        ra.action, ra.target, ra.activityType, 
        ra.timestamp,
        DATEDIFF(MINUTE, ra.timestamp, GETDATE()) as minutesAgo,
        ra.id
      FROM RealtimeActivity ra
      LEFT JOIN Users u ON ra.userId = u.id
      WHERE ra.dealershipId = @dealershipId
      ORDER BY ra.timestamp DESC
    `;
    const activityResult = await executeQuery(activityQuery, { dealershipId });

    // Build dashboard data
    let dashboardData = {
      inventoryPerformance: {
        usedTurn: { 
          value: inventoryMetrics.usedTurn || 5.3, 
          trend: inventoryMetrics.usedTurnTrend || 'up', 
          comparison: 'Avg 6.1' 
        },
        inventoryAge: { 
          value: inventoryMetrics.inventoryAge || 69, 
          unit: 'days', 
          trend: inventoryMetrics.inventoryAgeTrend || 'down', 
          comparison: 'Over 90: 2' 
        },
        priceToMarket: { 
          value: inventoryMetrics.priceToMarket || 99.6, 
          unit: '%', 
          trend: inventoryMetrics.priceToMarketTrend || 'stable', 
          comparison: 'Over 100%: 0' 
        },
        daysToSale: { 
          value: inventoryMetrics.daysToSale || 79, 
          unit: 'days', 
          trend: inventoryMetrics.daysToSaleTrend || 'up', 
          comparison: '90-Days Ago: 64' 
        }
      },
      acquisition,
      sales: {
        totalClosed: salesData.totalClosed || 0,
        dealsPending: salesData.dealsPending || 0,
        topPerformers: [], // TODO: Add top performers query
        thisMonth: {
          goal: 100,
          actual: salesData.totalClosed || 0,
          quote: 100,
          pace: salesData.totalClosed || 0
        }
      },
      operations: {
        frontlineDays: inventoryMetrics.frontlineDays || 43.1,
        avgInvestment: inventoryMetrics.avgInvestment || 50635,
        merchandisingChecklist: {
          notFrontlineReady: 37,
          noDescription: 75,
          photos: 14,
          noPrice: 7,
          noTrim: 0,
          stalePhotos: 4,
          needAppraisal: 1,
          needsReview: 1,
          safetyRecalls: 4
        }
      },
      realtimeActivity: activityResult.recordset.map(activity => ({
        id: activity.id,
        user: activity.userName,
        action: activity.action,
        target: activity.target,
        timestamp: activity.timestamp,
        minutesAgo: activity.minutesAgo,
        type: activity.activityType
      }))
    };
    
    // Filter data based on user role
    if (req.user.role === 'team_member') {
      // Team members have limited access to financial data
      dashboardData.operations.avgInvestment = undefined;
    }

    res.json(dashboardData);
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch dashboard data', status: 500 }
    });
  }
});

/**
 * @swagger
 * /dashboard/realtime-activity:
 *   get:
 *     summary: Get real-time activity feed
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Activity feed
 */
router.get('/realtime-activity', authenticateToken, (req, res) => {
  try {
    res.json(mockDashboardData.realtimeActivity);
  } catch (error) {
    console.error('Activity feed error:', error);
    res.status(500).json({
      error: { message: 'Failed to fetch activity feed', status: 500 }
    });
  }
});

// Middleware to authenticate JWT token (simplified version)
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