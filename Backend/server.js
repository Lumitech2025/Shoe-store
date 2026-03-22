import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import productRoutes from "./routers/product.route.js";
import cartRoutes from "./routers/cart.route.js";
import couponRoutes from "./routers/coupon.route.js";
import cors from "cors";

import analyticsRoutes from "./routers/analytics.route.js";


// 1. Load environment variables
dotenv.config();


import authRoutes from "./routers/auth.route.js";
import { connectDB } from "./Lib/db.js";



const app = express();
const PORT = process.env.PORT || 5000;

// 2. Middleware
app.use(cors({origin: "http://localhost:5173", credentials: true }));
app.use(express.json()); // Allows us to parse JSON data in the request body
app.use(cookieParser()); // Allows us to parse cookies for authentication
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/analytics", analyticsRoutes);




// 3. Basic Test Route
app.get("/", (req, res) => {
    res.send("Shoe Store API is running...");
});

// 4. Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    // Just call the function normally
    connectDB();
});




