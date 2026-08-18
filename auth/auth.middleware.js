const jwt = require("jsonwebtoken");
const userModel = require("../models/user.module");
const ApiError = require("../utilise/ApiError");

const auth = async (req, res, next) => {
    try {
        const token = req.headers.authorization;

        if (!token) {
            throw new ApiError("Please login first", 401);
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_ACCESS_TOKEN
        );

        const user = await userModel.findById(decoded.id);

        if (!user) {
            throw new ApiError("User not found", 404);
        }

        req.user = user;

        next();
    } catch (err) {
        next(err);
    }
};

module.exports = auth;