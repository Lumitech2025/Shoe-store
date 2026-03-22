import Product from "../Models/product.model.js";
import { redis } from "../Lib/redis.js";

// --- GET ALL PRODUCTS ---
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({}); 
        res.json({ products });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --- CREATE PRODUCT (Umoja Style) ---
export const createProduct = async (req, res) => {
    try {
        const { 
            name, 
            description, 
            price, 
            images,    // Changed to plural for galleries
            category, 
            sizes,     // New: Array of sizes (e.g. [40, 41, 42])
            colors,    // New: Array of colors (e.g. ["Grey", "Black"])
            brand,     // New: For that "Umoja" or "SoleStore" branding
            isFeatured 
        } = req.body;
        
        const product = await Product.create({
            name, 
            description, 
            price, 
            images, 
            category, 
            sizes, 
            colors, 
            brand, 
            isFeatured
        });

        // OPTIONAL: If you use Redis to cache featured products, clear it here
        // await redis.del("featured_products");

        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// --- DELETE PRODUCT ---
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        // If you store images on Cloudinary, you'd delete them here too
        await Product.findByIdAndDelete(req.params.id);

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        console.log("Error in deleteProduct controller", error.message);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};