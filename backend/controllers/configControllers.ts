/**
 * Configuration Controllers
 */

import { type Request, type Response } from 'express';
import Configuration from '../models/Configuration.js';

/**
 * Retrieves a configuration by its ID
 * 
 * This controller handles GET requests to fetch a specific configuration
 * document from the database using the provided configId parameter.
 * 
 * @param {Request} req - Express request object containing the configId in params
 * @param {Response} res - Express response object for sending the result
 * @returns {Promise<Response>} JSON response with configuration data or error message
 */
export const getConfig = async (req: Request, res: Response) => {
    // Extract configId from URL parameters
    const configId: string | undefined = req.params.id;

    // Validate that configId is provided
    if (!configId) return res.status(400).json({ message: 'Configuration ID is required' });

    try {
        // Query the database to find configuration by configId
        const data = await Configuration.findOne({ configId });

        // Check if configuration exists
        if (!data) return res.status(404).json({ message: 'Configuration not found' });

        // Return the found configuration data
        return res.status(200).json(data);
    } catch (error: any) {
        // Handle any database or server errors
        return res.status(500).json({ message: 'Error retrieving configuration', error: error.message });
    }
}

/**
 * Updates the remark field of a configuration
 * 
 * This controller handles PUT requests to update the remark field
 * of a specific configuration document in the database.
 * 
 * @param {Request} req - Express request object containing configId in params and newRemark in body
 * @param {Response} res - Express response object for sending the result
 * @returns {Promise<Response>} JSON response with success message or error
 */
export const updateConfig = async (req: Request, res: Response) => {
    // Extract configId from URL parameters
    const configId: string | undefined = req.params.id;

    // Extract newRemark from request body
    const { newRemark }: { newRemark: string } = req.body;

    // Validate that both configId and newRemark are provided
    if (!configId || !newRemark) return res.status(400).json({ message: 'Configuration ID and new remark are required' });

    try {
        // Update the configuration document with the new remark
        // { new: true } returns the updated document
        const updatedConfig = await Configuration.findOneAndUpdate(
            { configId },
            { remark: newRemark },
            { new: true }
        );

        // Check if configuration was found and updated
        if (!updatedConfig) return res.status(404).json({ message: 'Configuration not found' });

        // Return success message
        res.status(200).json({ message: 'success' });
    } catch (error: any) {
        // Handle any database or server errors
        return res.status(500).json({ message: 'Error updating configuration', error: error.message });
    }
}