/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Total income, Total expenses& Net balance, Category wise totals, Recent activity and Monthly or weekly trends
 */
/**
 * @swagger
 * /dashboard/summary:
 *   get:
 *     summary: Get summary (Viewer, Admin & Analyst)
 *     tags: [Dashboard]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Records summary fetched successfully
 */
/**
 * @swagger
 * /dashboard/category:
 *   get:
 *     summary: Get category-wise summary (Viewer, Admin & Analyst)
 *     tags: [Dashboard]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Category-wise Summary fetched successfully
 */

/**
 * @swagger
 * /dashboard/recentActivity:
 *   get:
 *     summary: Get recent activity (Admin & Analyst Only)
 *     tags: [Dashboard]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Recent records fetched successfully
 */

/**
 * @swagger
 * /dashboard/monthlyTrends:
 *   get:
 *     summary: Get monthly trends (Admin & Analyst Only)
 *     tags: [Dashboard]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Monthly trends fetched successfully
 */

export {}