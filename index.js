import express from "express";
import dbConnect from "./config/dbConnect.js";
import authrouter from "./routes/auth.js";

const port = process.env.PORT || 5000;
const app = express();
app.use(express.json());

app.use("/api/auth", authrouter);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(port, () => {
  dbConnect();
  console.log(`Server is running on port ${port}`);
});
