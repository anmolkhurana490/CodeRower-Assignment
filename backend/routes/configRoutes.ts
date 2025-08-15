/**
 * Configuration Routes
 */

import express from 'express';
import { getConfig, updateConfig } from '../controllers/configControllers';

const router = express.Router();

/**
 * Route: GET /api/configurations/:id
 * Retrieves a configuration by its ID.
 * 
 * Example: GET /api/configurations/qwertyuiop
 */
router.get('/:id', getConfig);

/**
 * Route: PUT /api/configurations/:id
 * Updates the remark field of a configuration by its ID.
 * Expected request body: { "newRemark": "updated remark text" }
 * 
 * Example: PUT /api/configurations/qwertyuiop
 */
router.put('/:id', updateConfig);

export default router;