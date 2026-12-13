
const Comment = require("../models/Comment");
const Issue = require("../models/Issue");

const createComment = async (req, res) => {
    try {
        const { text } = req.body;
        const { issueId } = req.params;

        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        if (text.trim().length > 1000) {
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
            text: text.trim()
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
        res.status(500).json({
            message: "Failed to add comment"
        });
    }
};

const getComments = async (req, res) => {
    try {
        const { issueId } = req.params;

        const comments = await Comment.find({ issue: issueId })
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        const isAdmin = req.user.role === "admin";

        const formattedComments = comments.map(comment => ({
            id: comment._id,
            text: comment.text,
            author: isAdmin
                ? {
                    name: comment.author.name,
                    email: comment.author.email
                }
                : "Anonymous Student",
            canEdit: comment.author._id.toString() === req.user.id,
            createdAt: comment.createdAt
        }));

        res.status(200).json({
            count: formattedComments.length,
            comments: formattedComments
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch comments"
        });
    }
};

const updateComment = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        if (text.trim().length > 1000) {
            return res.status(400).json({
                message: "Comment cannot exceed 1000 characters"
            });
        }

        const comment = await Comment.findById(req.params.commentId);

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

        comment.text = text.trim();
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
        res.status(500).json({
            message: "Failed to update comment"
        });
    }
};

const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.commentId);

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

        await Comment.findByIdAndDelete(req.params.commentId);

        res.status(200).json({
            message: "Comment deleted successfully"
        });

    } catch (error) {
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
