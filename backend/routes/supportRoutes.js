
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    toggleSupport,
    getSupportCount
} = require("../controllers/supportController");

router.post("/:issueId", protect, toggleSupport);

router.get("/:issueId", protect, getSupportCount);

module.exports = router;
