import User from "../Models/user.model.js";
import Product from "../Models/product.model.js";
import Order from "../Models/order.model.js";

export const getAnalyticsData = async () => {
	const totalUsers = await User.countDocuments();
	const totalProducts = await Product.countDocuments();

	const salesData = await Order.aggregate([
		{
			$group: {
				_id: null, // Groups everything together
				totalSales: { $sum: 1 },
				totalRevenue: { $sum: "$totalAmount" },
			},
		},
	]);

	const { totalSales = 0, totalRevenue = 0 } = salesData[0] || {};

	return {
		users: totalUsers,
		products: totalProducts,
		totalSales,
		totalRevenue,
	};
};

// This handles the request from the dashboard
export const getAnalytics = async (req, res) => {
	try {
		const analyticsData = await getAnalyticsData();

		// Optional: We could also calculate daily sales for a chart here
		const endDate = new Date();
		const startDate = new Date(endDate.getTime() - 7 * 24 * 60 * 60 * 1000); // Last 7 days

		res.json({
			analyticsData,
		});
	} catch (error) {
		console.log("Error in analytics controller", error.message);
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

