import express from "express";
import { Register, Login, verifyToken } from "../controllers/auth.js";

const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);
router.get("/verify", verifyToken);

export default router;