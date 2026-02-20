import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const gettoken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "1m",
  });
};

export const refreshtoken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};
