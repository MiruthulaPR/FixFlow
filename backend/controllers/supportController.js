
const mongoose = require("mongoose");
const Support = require("../models/Support");
const Issue = require("../models/Issue");

// Support or Withdraw Support
const toggleSupport = async (req, res) => {
    try {
        const { issueId } = req.params;

        if (!mongoose.isValidObjectId(issueId)) {
            return res.status(400).json({
                message: "Invalid issue ID"
            });
        }

        const issue = await Issue.findById(issueId);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const existingSupport = await Support.findOne({
            issue: issueId,
            student: req.user.id
        });

        if (existingSupport) {
            await Support.findByIdAndDelete(existingSupport._id);

            return res.status(200).json({
                message: "Support withdrawn successfully",
                supported: false
            });
        }

        await Support.create({
            issue: issueId,
            student: req.user.id
        });

        res.status(201).json({
            message: "Issue supported successfully",
            supported: true
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already supported this issue"
            });
        }

        console.error("Toggle support error:", error.message);

        res.status(500).json({
            message: "Failed to update support"
        });
    }
};

// Get Support Count
const getSupportCount = async (req, res) => {
    try {
        const { issueId } = req.params;

        if (!mongoose.isValidObjectId(issueId)) {
            return res.status(400).json({
                message: "Invalid issue ID"
            });
        }

        const issue = await Issue.findById(issueId);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const count = await Support.countDocuments({
            issue: issueId
        });

        res.status(200).json({
            issueId,
            supportCount: count
        });

    } catch (error) {
        console.error("Get support count error:", error.message);

        res.status(500).json({
            message: "Failed to fetch support count"
        });
    }
};

module.exports = {
    toggleSupport,
    getSupportCount
};
