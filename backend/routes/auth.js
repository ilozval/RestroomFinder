import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const SECRET = process.env.JWT_SECRET;

// Signup api
router.post("/signup", async (req, res) => {
    const { username, password, wheelchairAccessible, babyChangingStation } = req.body;
    console.log(req.body);
    try {
        const existingUser = await User.findOne({ username });
        if (existingUser) return res.status(400).json({ message: "Username already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashedPassword, wheelchairAccessible, babyChangingStation });

        await user.save();
        res.status(201).json({ message: "User created successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login api
router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1d" });

        res.status(200).json({ token, user: { username: user.username, wheelchairAccessible: user.wheelchairAccessible, babyChangingStation: user.babyChangingStation } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
