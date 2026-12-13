
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { findSimilarIssues } = require("../controllers/duplicateController");

router.get("/", protect, findSimilarIssues);

module.exports = router;
