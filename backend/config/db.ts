/**
 * Database Configuration Module
 */

import mongoose from "mongoose";
import { configDotenv } from "dotenv";

// Load environment variables from .env file
configDotenv({ quiet: true });

/**
 * Establishes connection to MongoDB database
 * 
 * @returns {Promise<void>} Promise that resolves when connection is established
 */
export const connectDB = async () => {
    // Connect to MongoDB using connection string from environment variables
    mongoose.connect(process.env.MONGO_URI as string);
    console.log("MongoDB connected successfully");
};