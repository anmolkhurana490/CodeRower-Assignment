/**
 * Configuration Data Model
 */

import mongoose from 'mongoose';

/**
 * MongoDB schema for configuration documents
 * 
 * Defines the structure and validation rules for configuration data:
 * - configId: Unique identifier for each configuration (required, unique)
 * - data: 2D array of strings containing configuration data (required)
 * - remark: Optional text field for additional notes
 * - timestamps: Automatically adds createdAt and updatedAt fields
 */
const configurationSchema = new mongoose.Schema({
    configId: {
        type: String,
        required: true,
        unique: true
    },

    data: {
        type: [[String]],
        required: true
    },

    remark: {
        type: String
    },
}, {
    timestamps: true
});

/**
 * Mongoose model for Configuration documents
 * 
 * This model provides an interface to interact with the 'configurations' collection in MongoDB, including CRUD operations.
 */
const Configuration = mongoose.model('Configuration', configurationSchema);

export default Configuration;