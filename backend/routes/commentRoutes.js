
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createComment,
    getComments,
    updateComment,
    deleteComment
} = require("../controllers/commentController");

router.post("/:issueId", protect, createComment);

router.get("/:issueId", protect, getComments);

router.put("/:commentId", protect, updateComment);

router.delete("/:commentId", protect, deleteComment);

module.exports = router;
