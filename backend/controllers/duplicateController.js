
const Issue = require("../models/Issue");

const findSimilarIssues = async (req, res) => {
    try {
        const { title, category, location } = req.query;

        if (!title && !category && !location) {
            return res.status(400).json({
                message: "Provide a title, category or location to search"
            });
        }

        const conditions = [];

        if (title && title.trim()) {
            const escapedTitle = title.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            conditions.push({
                title: { $regex: escapedTitle, $options: "i" }
            });
        }

        if (category && category.trim()) {
            conditions.push({
                category: category.trim()
            });
        }

        if (location && location.trim()) {
            const escapedLocation = location.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            conditions.push({
                location: { $regex: escapedLocation, $options: "i" }
            });
        }

        const issues = await Issue.find({
            $or: conditions
        })
            .populate("createdBy", "name")
            .sort({ createdAt: -1 })
            .limit(10);

        res.status(200).json({
            message: "Similar issues retrieved successfully",
            count: issues.length,
            issues
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to find similar issues"
        });
    }
};

module.exports = { findSimilarIssues };
