import usermodel from "../models/user.js";
import sendEmail from "../utils/sendemail.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const Register = async (req, res) => {
try {
    const { name, email, password, role, hotel } = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  return res.status(400).json({ success: false, message: "Invalid email format" });
}


    // 1️⃣ Check if user already exists
    const existingUser = await usermodel.findOne({ email });
    if (existingUser) {
    return res
        .status(400)
        .json({ success: false, message: "User already exists. Please use another email." });
    }
        const strongPassword = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
        if (!strongPassword.test(password)) {
        return res.status(400).json({ success: false, message: "Password must include uppercase, number, and special character" });
        }
    const hashedPassword = await bcrypt.hash(password, 10);


    const newUser = new usermodel({
    name,
    email,
    password: hashedPassword,
      role: role || "user", // default role = user
      hotel: role === "receptionist" ? hotel : undefined, // only receptionists linked to hotel
    });

    // Only send email if valid
if (role !== "receptionist" || (role === "receptionist" && hotel)) {
    await sendEmail(
        email,
        "Welcome to Hotel Booking System",
        `Hi ${name || "User"},\n\nThank you for registering with us! We're excited to have you on board.\n\nBest Regards,\nHotel Management Team`
    );
} else {
    return res.status(400).json({
        success: false,
        message: "Receptionist must be assigned to a hotel before registration."
    });
}


    // 5️⃣ Save user
    await newUser.save();

    // 6️⃣ Send response
    res.status(201).json({
    success: true,
    message: "User registered successfully",
    user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        hotel: newUser.hotel || null,
    },
    });
} catch (error) {
    res.status(500).json({ success: false, message: error.message });
}
};

export const Login = async (req, res) => {
try {
    const { email, password } = req.body;

    const user = await usermodel.findOne({ email }).populate("hotel");
    if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
    return res.status(403).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
    );

    res.status(200).json({
    success: true,
    message: "Login successful",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        hotel: user.hotel || null,
    },
    });
} catch (error) {
    res.status(500).json({ success: false, message: error.message });
}
};
export const verifyToken = async (req, res) => {
try {
    const token = req.headers.authorization?.split(" ")[1]; // "Bearer token"
    if (!token) {
    return res.status(401).json({ success: false, message: "Access denied. No token provided." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await usermodel.findById(decoded.id).populate("hotel");

    if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
    success: true,
    user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        hotel: user.hotel || null,
    },
    });
} catch (error) {
    res.status(401).json({ success: false, message: "Invalid or expired token" });
}
};