
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
    createIssue,
    getIssues,
    updateIssue
} = require("../controllers/issueController");

router.post("/", protect, createIssue);

router.get("/", protect, getIssues);

router.put("/:id", protect, admin, updateIssue);

module.exports = router;
