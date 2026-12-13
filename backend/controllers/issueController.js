
const mongoose = require("mongoose");
const Issue = require("../models/Issue");

const allowedCategories = [
    "Wi-Fi",
    "Classroom",
    "Electrical",
    "Water",
    "Sanitation",
    "Furniture",
    "Other"
];

const allowedStatuses = ["Pending", "In Progress", "Resolved"];
const allowedPriorities = ["Low", "Medium", "High"];

// Create Issue
const createIssue = async (req, res) => {
    try {
        const { title, description, category, location } = req.body;

        if (
            typeof title !== "string" ||
            typeof description !== "string" ||
            typeof category !== "string" ||
            typeof location !== "string"
        ) {
            return res.status(400).json({
                message: "Please provide valid issue details"
            });
        }

        const cleanTitle = title.trim();
        const cleanDescription = description.trim();
        const cleanCategory = category.trim();
        const cleanLocation = location.trim();

        if (!cleanTitle || !cleanDescription || !cleanCategory || !cleanLocation) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        if (cleanTitle.length > 100) {
            return res.status(400).json({
                message: "Title cannot exceed 100 characters"
            });
        }

        if (cleanDescription.length > 2000) {
            return res.status(400).json({
                message: "Description cannot exceed 2000 characters"
            });
        }

        if (cleanLocation.length > 100) {
            return res.status(400).json({
                message: "Location cannot exceed 100 characters"
            });
        }

        if (!allowedCategories.includes(cleanCategory)) {
            return res.status(400).json({
                message: "Invalid issue category"
            });
        }

        const issue = await Issue.create({
            title: cleanTitle,
            description: cleanDescription,
            category: cleanCategory,
            location: cleanLocation,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Issue reported successfully",
            issue
        });

    } catch (error) {
        console.error("Create issue error:", error.message);

        res.status(500).json({
            message: "Failed to report issue"
        });
    }
};

// Get All Issues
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
        console.error("Get issues error:", error.message);

        res.status(500).json({
            message: "Failed to fetch issues"
        });
    }
};

// Update Issue (Admin)
const updateIssue = async (req, res) => {
    try {
        const { status, priority } = req.body;

        if (
            status !== undefined &&
            (typeof status !== "string" || !allowedStatuses.includes(status))
        ) {
            return res.status(400).json({
                message: "Invalid issue status"
            });
        }

        if (
            priority !== undefined &&
            (typeof priority !== "string" || !allowedPriorities.includes(priority))
        ) {
            return res.status(400).json({
                message: "Invalid issue priority"
            });
        }

        if (status === undefined && priority === undefined) {
            return res.status(400).json({
                message: "Provide a status or priority to update"
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid issue ID"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        if (status !== undefined) issue.status = status;
        if (priority !== undefined) issue.priority = priority;

        await issue.save();

        res.status(200).json({
            message: "Issue updated successfully",
            issue
        });

    } catch (error) {
        console.error("Update issue error:", error.message);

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
