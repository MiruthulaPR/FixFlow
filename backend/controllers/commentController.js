
const mongoose = require("mongoose");
const Comment = require("../models/Comment");
const Issue = require("../models/Issue");

// Create Comment
const createComment = async (req, res) => {
    try {
        const { text } = req.body;
        const { issueId } = req.params;

        if (!mongoose.isValidObjectId(issueId)) {
            return res.status(400).json({
                message: "Invalid issue ID"
            });
        }

        if (typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        const cleanText = text.trim();

        if (cleanText.length > 1000) {
            return res.status(400).json({
                message: "Comment cannot exceed 1000 characters"
            });
        }

        const issue = await Issue.findById(issueId);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const comment = await Comment.create({
            issue: issueId,
            author: req.user.id,
            text: cleanText
        });

        res.status(201).json({
            message: "Comment added successfully",
            comment: {
                id: comment._id,
                text: comment.text,
                author: "Anonymous Student",
                createdAt: comment.createdAt
            }
        });

    } catch (error) {
        console.error("Create comment error:", error.message);

        res.status(500).json({
            message: "Failed to add comment"
        });
    }
};

// Get Comments
const getComments = async (req, res) => {
    try {
        const { issueId } = req.params;

        if (!mongoose.isValidObjectId(issueId)) {
            return res.status(400).json({
                message: "Invalid issue ID"
            });
        }

        const comments = await Comment.find({ issue: issueId })
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        const isAdmin = req.user.role === "admin";

        const formattedComments = comments.map(comment => ({
            id: comment._id,
            text: comment.text,
            author: isAdmin
                ? {
                    name: comment.author?.name || "Unknown Student",
                    email: comment.author?.email || ""
                }
                : "Anonymous Student",
            canEdit: comment.author
                ? comment.author._id.toString() === req.user.id
                : false,
            createdAt: comment.createdAt
        }));

        res.status(200).json({
            count: formattedComments.length,
            comments: formattedComments
        });

    } catch (error) {
        console.error("Get comments error:", error.message);

        res.status(500).json({
            message: "Failed to fetch comments"
        });
    }
};

// Update Comment
const updateComment = async (req, res) => {
    try {
        const { text } = req.body;
        const { commentId } = req.params;

        if (!mongoose.isValidObjectId(commentId)) {
            return res.status(400).json({
                message: "Invalid comment ID"
            });
        }

        if (typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        const cleanText = text.trim();

        if (cleanText.length > 1000) {
            return res.status(400).json({
                message: "Comment cannot exceed 1000 characters"
            });
        }

        const comment = await Comment.findById(commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        const isOwner = comment.author.toString() === req.user.id;

        if (!isOwner) {
            return res.status(403).json({
                message: "You can only edit your own comments"
            });
        }

        comment.text = cleanText;
        await comment.save();

        res.status(200).json({
            message: "Comment updated successfully",
            comment: {
                id: comment._id,
                text: comment.text,
                author: "Anonymous Student",
                createdAt: comment.createdAt
            }
        });

    } catch (error) {
        console.error("Update comment error:", error.message);

        res.status(500).json({
            message: "Failed to update comment"
        });
    }
};

// Delete Comment
const deleteComment = async (req, res) => {
    try {
        const { commentId } = req.params;

        if (!mongoose.isValidObjectId(commentId)) {
            return res.status(400).json({
                message: "Invalid comment ID"
            });
        }

        const comment = await Comment.findById(commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        const isOwner = comment.author.toString() === req.user.id;
        const isAdmin = req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: "You cannot delete this comment"
            });
        }

        await Comment.findByIdAndDelete(commentId);

        res.status(200).json({
            message: "Comment deleted successfully"
        });

    } catch (error) {
        console.error("Delete comment error:", error.message);

        res.status(500).json({
            message: "Failed to delete comment"
        });
    }
};

module.exports = {
    createComment,
    getComments,
    updateComment,
    deleteComment
};
