import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConnect.js";
import authrouter from "./routes/auth.js";

dotenv.config();

const port = process.env.PORT || 5000;
const app = express();
app.use(express.json());

app.use("/api/auth", authrouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

dbConnect()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
  });
