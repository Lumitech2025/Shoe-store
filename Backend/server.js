import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

// 1. Load environment variables
dotenv.config();

import authRoutes from "./routers/auth.route.js";
import { connectDB } from "Backend/lib/db.js";
import cookieParser from "cookie-parser";


const app = express();
const PORT = process.env.PORT || 5000;

// 2. Middleware
app.use(express.json()); // Allows us to parse JSON data in the request body
app.use(cookieParser()); // Allows us to parse cookies for authentication
app.use("/api/auth", authRoutes);

// 3. Basic Test Route
app.get("/", (req, res) => {
    res.send("Shoe Store API is running...");
});

// 4. Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    connectDB();
});

