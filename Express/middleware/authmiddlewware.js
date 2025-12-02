import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../models/user.js";
dotenv.config();


export const verifyToken = async (req, res, next) => {
try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. No token provided." });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).populate("hotel");

    if (!user) {
    return res.status(404).json({ message: "User not found." });
    }

    req.user = user;
    next();
} catch (err) {
    return res.status(401).json({ message: "Invalid or expired token." });
}
};

export const authorizeRoles = (...roles) => {
return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "You are not authorized for this action." });
    }
    next();
};
};