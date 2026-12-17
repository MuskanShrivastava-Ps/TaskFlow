const errorHandler = (err, req, res, next) => {
    console.error(err,err.message);

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: `Invalid ${err.path}`
        });
    }

    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({
            success: false,
            message: messages.join(", ")
        });
    }

    if (err.code === 11000) {
        const field = Object.keys(err.keyValue || {})[0] || "value";
        return res.status(409).json({
            success: false,
            message: `${field} already exists`
        });
    }

    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }

    if (err.name === "TokenExpiredError") {
        return res.status(401).json({
            success: false,
            message: "Token expired, please login again"
        });
    }

    return res.status(500).json({
        success: false,
        message: "Something went wrong"
    });
};

export default errorHandler;   