
const Issue = require("../models/Issue");

const findSimilarIssues = async (req, res) => {
    try {
        const { title, category, location } = req.query;

        const inputs = [title, category, location];

        if (inputs.some(value => value !== undefined && typeof value !== "string")) {
            return res.status(400).json({
                message: "Search fields must contain text"
            });
        }

        const cleanTitle = title?.trim();
        const cleanCategory = category?.trim();
        const cleanLocation = location?.trim();

        if (!cleanTitle && !cleanCategory && !cleanLocation) {
            return res.status(400).json({
                message: "Provide a title, category or location to search"
            });
        }

        if (cleanTitle && cleanTitle.length > 100) {
            return res.status(400).json({
                message: "Title search cannot exceed 100 characters"
            });
        }

        if (cleanLocation && cleanLocation.length > 100) {
            return res.status(400).json({
                message: "Location search cannot exceed 100 characters"
            });
        }

        const allowedCategories = [
            "Wi-Fi",
            "Classroom",
            "Electrical",
            "Water",
            "Sanitation",
            "Furniture",
            "Other"
        ];

        if (cleanCategory && !allowedCategories.includes(cleanCategory)) {
            return res.status(400).json({
                message: "Invalid issue category"
            });
        }

        const conditions = [];

        if (cleanTitle) {
            const escapedTitle = cleanTitle.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            conditions.push({
                title: { $regex: escapedTitle, $options: "i" }
            });
        }

        if (cleanCategory) {
            conditions.push({
                category: cleanCategory
            });
        }

        if (cleanLocation) {
            const escapedLocation = cleanLocation.replace(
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
        console.error("Duplicate search error:", error.message);

        res.status(500).json({
            message: "Failed to find similar issues"
        });
    }
};

module.exports = { findSimilarIssues };
