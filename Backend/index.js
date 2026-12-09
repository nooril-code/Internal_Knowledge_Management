
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

// Health check (Public route)
app.get("/health", (req, res) => {
    res.send("Server is up and running healthy");
});

// Protected route
app.get("/api/protected", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "You have accessed a protected route successfully!",
        user: req.user
    });
});

// Server configuration
const PORT = process.env.PORT || 3000;

// Start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
