/**
 * @swagger
 * components:
 *   schemas:
 *     Record:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         amount:
 *           type: number
 *         type:
 *           type: string
 *           enum: ["income", "expense"]
 *         category:
 *           type: string
 *           enum: ["salary", "freelance", "food", "rent", "health", "investment", "transportation", "shopping", "utilities", "gift", "other"]
 *         notes:
 *           type: string
 *         date:
 *           type: string
 *         owner:
 *           type: string
 *         createdAt:
 *           type: string
 *         updatedAt:
 *           type: string
 */

/**
 * @swagger
 * /records:
 *   get:
 *     summary: Get all records (Admin & Analyst only)
 *     tags: [Records]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         example: 10
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [date, -date, category, -category, type, -type]
 *         description: Field to sort by
 *         example: "-date"
 *       - in: query
 *         name: mine
 *         schema:
 *           type: boolean
 *         description: Return only records of the logged in user
 *     responses:
 *       200:
 *         description: Records fetched successfully
 *       403:
 *         description: Not allowed
 */

/**
 * @swagger
 * /records:
 *   post:
 *     summary: Create a record (Admin & Analyst only)
 *     tags: [Records]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *               - type
 *               - category
 *             properties:
 *               amount:
 *                 type: number
 *               type:
 *                 type: string
 *                 enum: ["income", "expense"]
 *               category:
 *                 type: string
 *                 enum: ["Salary", "Freelance", "Food", "Rent", "Health", "Investment", "Transportation", "Shopping", "Utilities", "Gifts", "Other"]
 *               notes:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-04-03"
 *                 description: "Transaction date (YYYY-MM-DD or ISO format)"
 *     responses:
 *       201:
 *         description: Record created successfully
 *       403:
 *         description: Not allowed
 */

/**
 * @swagger
 * /records/{record_id}:
 *   get:
 *     summary: Get a record by ID (Admin & Analyst only)
 *     tags: [Records]
 *     security:
 *       cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: record_id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record fetched successfully
 *       404:
 *         description: Record not found
 */

/**
 * @swagger
 * /records/{record_id}:
 *   patch:
 *     summary: Update a record (Admin & Analyst only)
 *     tags: [Records]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: record_id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *               - type
 *               - category
 *             properties:
 *               amount:
 *                 type: number
 *               type:
 *                 type: string
 *                 enum: ["income", "expense"]
 *               category:
 *                 type: string
 *               notes:
 *                 type: string
 *               date:
 *                 type: string 
 *                 format: date-time
 *                 example: "2026-04-03"
 *     responses:
 *       200:
 *         description: Record updated successfully
 *       403:
 *         description: Not allowed
 *       404:
 *         description: Record not found
 */

/**
 * @swagger
 * /records/{record_id}:
 *   delete:
 *     summary: Delete a record (Admin & Analyst only)
 *     tags: [Records]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: record_id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record deleted successfully
 *       403:
 *         description: Not allowed
 *       404:
 *         description: Record not found
 */

export {}