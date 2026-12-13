
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
    getDashboardData
} = require("../controllers/dashboardController");

router.get("/", protect, admin, getDashboardData);

module.exports = router;
