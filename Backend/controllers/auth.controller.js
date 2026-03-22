import User from "../Models/user.model.js";
import { redis } from "../Lib/redis.js";
import jwt from "jsonwebtoken";

// 1. Generate the Tokens
const generateTokens = (userId) => {
	const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
		expiresIn: "15m",
	});

	const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
		expiresIn: "7d",
	});

	return { accessToken, refreshToken };
};

// 2. Store Refresh Token in Redis
const storeRefreshToken = async (userId, refreshToken) => {
	await redis.set(`refresh_token:${userId}`, refreshToken, "EX", 7 * 24 * 60 * 60); // 7 days expiration
};

// 3. Set Cookies with Security
const setCookies = (res, accessToken, refreshToken) => {
	res.cookie("accessToken", accessToken, {
		httpOnly: true, // Prevents XSS (JavaScript cannot read this cookie)
		secure: process.env.NODE_ENV === "development", // Only works over HTTPS in production
		sameSite: "strict", // Prevents CSRF attacks
		maxAge: 15 * 60 * 1000, // 15 minutes
	});
	res.cookie("refreshToken", refreshToken, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "development",
		sameSite: "strict",
		maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
	});
};

// --- SIGNUP LOGIC ---
export const signup = async (req, res) => {
	const { email, password, name} = req.body;
	try {
		const userExists = await User.findOne({ email });
		if (userExists) return res.status(400).json({ message: "User already exists" });

		const user = await User.create({ name, email, password});

		// --- AUTHENTICATION LOGIC ---
		const { accessToken, refreshToken } = generateTokens(user._id);
		await storeRefreshToken(user._id, refreshToken);
		setCookies(res, accessToken, refreshToken);

		res.status(201).json({
			_id: user._id,
			name: user.name,
			email: user.email,
			role: user.role,
		});
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// --- LOGIN LOGIC ---

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (user && (await user.comparePassword(password))) {
            // OPTIONAL: If this login is coming from the Admin Portal, 
            // you might want to check the role here.
            // Or, handle this on the Frontend like we planned!

            const { accessToken, refreshToken } = generateTokens(user._id);
            await storeRefreshToken(user._id, refreshToken);
            setCookies(res, accessToken, refreshToken);

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role, // "admin" or "customer"
            });
        } else {
            res.status(400).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (refreshToken) {
            const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
            await redis.del(`refresh_token:${decoded.userId}`);
        }

        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");
        res.json({ message: "Logged out successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const getShoppers = async (req, res) => {
    try {
        const shoppers = await User.find({ role: "customer" }).select("-password");
        res.json(shoppers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};