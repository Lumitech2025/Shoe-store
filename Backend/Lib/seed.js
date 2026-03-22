import Order from "../Models/order.model.js";
import Product from "../Models/product.model.js";
import User from "../Models/user.model.js";

export const seedMockData = async () => {
    try {
        // 1. Get your admin user ID
        const admin = await User.findOne({ role: "admin" });
        if (!admin) return console.log("Please create an admin user first!");

        // 2. Create some sample products if they don't exist
        const products = await Product.insertMany([
            { name: "Nike Air", description: "Classic", price: 120, category: "Shoes", image: "img1.jpg" },
            { name: "Adidas Ultra", description: "Running", price: 180, category: "Shoes", image: "img2.jpg" }
        ]);

        // 3. Create mock orders for the last 7 days
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() - i);

            await Order.create({
                user: admin._id,
                products: [{ product: products[0]._id, quantity: 2, price: 120 }],
                totalAmount: 240,
                createdAt: date
            });
        }
        console.log("Database seeded with 7 days of sales!");
    } catch (error) {
        console.error("Seeding failed:", error);
    }
};