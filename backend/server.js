
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import dns from "node:dns";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import connectDB from "./config/db.js";
import shopRoutes from "./routes/shopRoutes.js";
import { configureCloudinary } from "./config/cloudinary.js";
import userRoutes from "./routes/userRoutes.js"

dotenv.config();
// Configure Cloudinary
configureCloudinary();

const app = express();


dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TiffinBox API",
  });
});


// Authentication Routes
app.use("/api/auth", authRoutes);
// admin routes 
app.use("/api/admin", adminRoutes);
// shop route 
app.use("/api/shop", shopRoutes);
// user Routes
app.use("/api/user", userRoutes);



// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();