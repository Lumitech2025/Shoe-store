import Product from "../Models/product.model.js";

// 1. GET ALL PRODUCTS IN THE CART
export const getCartProducts = async (req, res) => {
	try {
		// req.user was attached by protectRoute
		const products = await Product.find({ _id: { $in: req.user.cartItems.map((item) => item.product) } });

		// Add quantity to each product object
		const cartItems = products.map((product) => {
			const item = req.user.cartItems.find((cartItem) => cartItem.product.toString() === product._id.toString());
			return { ...product.toJSON(), quantity: item.quantity };
		});

		res.json(cartItems);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

// 2. ADD TO CART
export const addToCart = async (req, res) => {
	try {
		const { productId } = req.body;
		const user = req.user;

		const existingItem = user.cartItems.find((item) => item.product.toString() === productId);
		if (existingItem) {
			existingItem.quantity += 1;
		} else {
			user.cartItems.push({ product: productId, quantity: 1 });
		}

		await user.save();
		res.json(user.cartItems);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

// 3. REMOVE ALL OF A SPECIFIC PRODUCT
export const removeAllFromCart = async (req, res) => {
	try {
		const { productId } = req.body;
		const user = req.user;
		if (!productId) {
			user.cartItems = [];
		} else {
			user.cartItems = user.cartItems.filter((item) => item.product.toString() !== productId);
		}
		await user.save();
		res.json(user.cartItems);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

