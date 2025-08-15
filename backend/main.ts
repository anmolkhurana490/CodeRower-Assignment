// Import required modules
import express from "express";
import { connectDB } from "./config/db";
import configRoutes from "./routes/configRoutes";
import cors from 'cors';
import bodyParser from "body-parser";

// Initialize Express app
const app = express();

// Integrate all necessary middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

// Connect to the database
connectDB();

// (Optional) Root route for testing
// app.get("/", (req, res) => {
//     res.send("Hello, World!");
// });

// Mount configuration routes at /api/configurations
app.use('/api/configurations', configRoutes);

// Start the server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`App is listening at port ${PORT}`);
});