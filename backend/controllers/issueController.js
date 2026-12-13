
const Issue = require("../models/Issue");

const createIssue = async (req, res) => {
    try {
        const { title, description, category, location } = req.body;

        if (!title || !description || !category || !location) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        const issue = await Issue.create({
            title,
            description,
            category,
            location,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Issue reported successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to report issue"
        });
    }
};

const getIssues = async (req, res) => {
    try {
        const issues = await Issue.find()
            .populate("createdBy", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: issues.length,
            issues
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch issues"
        });
    }
};

const updateIssue = async (req, res) => {
    try {
        const { status, priority } = req.body;

        const allowedStatuses = ["Pending", "In Progress", "Resolved"];
        const allowedPriorities = ["Low", "Medium", "High"];

        if (status && !allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid issue status"
            });
        }

        if (priority && !allowedPriorities.includes(priority)) {
            return res.status(400).json({
                message: "Invalid issue priority"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        if (status) issue.status = status;
        if (priority) issue.priority = priority;

        await issue.save();

        res.status(200).json({
            message: "Issue updated successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update issue"
        });
    }
};

module.exports = {
    createIssue,
    getIssues,
    updateIssue
};
