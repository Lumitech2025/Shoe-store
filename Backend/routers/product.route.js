import express from "express";
import { getAllProducts, createProduct, deleteProduct } from "../controllers/product.controller.js";
import { protectRoute, adminRoute } from "../Middleware/auth.middleware.js"; 

const router = express.Router();

router.get("/", getAllProducts);
router.delete("/:id", protectRoute, adminRoute, deleteProduct);
router.post("/", protectRoute, adminRoute, createProduct); 

export default router;