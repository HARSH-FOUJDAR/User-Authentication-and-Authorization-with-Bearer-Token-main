const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(express.json());

// Routes
const authRouter = require("./routes/authRoutes");
app.use("/auth", authRouter);

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "User Authentication API is running",
  });
});

// DB connect
connectDB();

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log("Server is running on port", port);
});
