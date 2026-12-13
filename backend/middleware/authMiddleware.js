
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Not authorized. Please login."
            });
        }

        const token = authHeader.substring(7).trim();

        if (!token || token.split(".").length !== 3) {
            return res.status(401).json({
                message: "Invalid authorization token"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (
            !decoded.id ||
            !["student", "admin"].includes(decoded.role)
        ) {
            return res.status(401).json({
                message: "Invalid token payload"
            });
        }

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = protect;
