import { refreshtoken, gettoken } from "../config/jwt.js";
import Users from "../model/auth.js";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const haspassword = await bcrypt.hash(password, 10);

    const user = await Users.create({
      name,
      email,
      password: haspassword,
    });

    await user.save();
    res.status(201).json({ message: "User registered successfully", token });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Users.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    let generatetoken = gettoken(user);
    let refreshtokenn = refreshtoken(user);

    user.refreshtoken = refreshtokenn;
    await user.save();
    res
      .status(200)
      .json({ message: "Login successful", generatetoken, refreshtokenn });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const { refreshtokenn } = req.body;

    if (!refreshtokenn) {
      return res.status(400).json({ message: "Refresh token is required" });
    }

    jwt.verify(refreshtokenn, process.env.JWT_SECRET, async (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: "Invalid refresh token" });
      }
      const user = await Users.findById(decoded.id);

      if (!user || user.refreshtoken !== refreshtokenn) {
        return res.status(401).json({ message: "Invalid refresh token" });
      }
      const newToken = gettoken(user);

      res
        .status(200)
        .json({ message: "Token refreshed successfully", token: newToken });
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
