
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const verifyToken = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        if (!process.env.JWT_SECRET_KEY) {
            throw new Error("JWT_SECRET_KEY is not configured");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        if (!decoded?.id) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        if (!process.env.JWT_SECRET_KEY) {
            return res.status(500).json({
                message: "Server authentication configuration is missing"
            });
        }

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

export const verifyAdmin = (req, res, next) => {

    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            message: "Admin access only"
        });
    }

    next();
};
