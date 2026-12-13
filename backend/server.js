
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const issueRoutes = require("./routes/issueRoutes");
const supportRoutes = require("./routes/supportRoutes");
const commentRoutes = require("./routes/commentRoutes");
const duplicateRoutes = require("./routes/duplicateRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

// Check essential environment variables
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    console.error("Missing required environment variables. Check backend/.env");
    process.exit(1);
}

// Security middleware
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: "1mb" }));

// General API rate limit
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many requests. Please try again later."
    }
});

// Login and registration rate limit
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many login or registration attempts. Please try again after 15 minutes."
    }
});

app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/support", supportRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/duplicates", duplicateRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("FixFlow Backend is running!");
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
