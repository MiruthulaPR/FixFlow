
const Issue = require("../models/Issue");
const Support = require("../models/Support");

const getDashboardData = async (req, res) => {
    try {
        const [
            totalIssues,
            pendingIssues,
            inProgressIssues,
            resolvedIssues,
            categoryCounts,
            locationCounts,
            topSupported,
            recentIssues
        ] = await Promise.all([
            Issue.countDocuments(),

            Issue.countDocuments({ status: "Pending" }),

            Issue.countDocuments({ status: "In Progress" }),

            Issue.countDocuments({ status: "Resolved" }),

            Issue.aggregate([
                {
                    $group: {
                        _id: "$category",
                        count: { $sum: 1 }
                    }
                },
                { $sort: { count: -1 } }
            ]),

            Issue.aggregate([
                {
                    $group: {
                        _id: "$location",
                        count: { $sum: 1 }
                    }
                },
                { $sort: { count: -1 } },
                { $limit: 5 }
            ]),

            Support.aggregate([
                {
                    $group: {
                        _id: "$issue",
                        supportCount: { $sum: 1 }
                    }
                },
                { $sort: { supportCount: -1 } },
                { $limit: 5 }
            ]),

            Issue.find()
                .sort({ createdAt: -1 })
                .limit(5)
                .populate("createdBy", "name")
        ]);

        const topIssueIds = topSupported.map(item => item._id);

        const topIssues = await Issue.find({
            _id: { $in: topIssueIds }
        }).populate("createdBy", "name");

        const topSupportedIssues = topSupported.map(item => {
            const issue = topIssues.find(
                current => current._id.toString() === item._id.toString()
            );

            return {
                issue,
                supportCount: item.supportCount
            };
        }).filter(item => item.issue);

        res.status(200).json({
            totalIssues,
            statusCounts: {
                pending: pendingIssues,
                inProgress: inProgressIssues,
                resolved: resolvedIssues
            },
            categoryCounts,
            locationCounts,
            topSupportedIssues,
            recentIssues
        });

    } catch (error) {
        console.error("Dashboard data error:", error.message);

        res.status(500).json({
            message: "Failed to fetch dashboard data"
        });
    }
};

module.exports = { getDashboardData };
