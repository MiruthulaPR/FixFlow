
const mongoose = require("mongoose");

const supportSchema = new mongoose.Schema({
    issue: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Issue",
        required: true
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

supportSchema.index(
    { issue: 1, student: 1 },
    { unique: true }
);

module.exports = mongoose.model("Support", supportSchema);
