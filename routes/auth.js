import express from "express";
import { login, refreshToken, register } from "../controller/auth.js";

const authrouter = express.Router();

authrouter.post("/register", register);
authrouter.post("/login", login);
authrouter.post("/refresh-token", refreshToken);

export default authrouter;
