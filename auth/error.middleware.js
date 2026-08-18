const { timeStamp } = require("node:console")

const errorMiddleware = async (err, req, res, next) => {
    let status = err.statusCode || 500
    let message = err.message || "Something went wrong"
    console.log(err)
    if (err.code == 11000) {
        status = 400
        message = "Data already exists with the given input"
    }
    if (err.name == "JsonWebTokenError" && err.message == "invalid signature") {
        status = 401
        message = "You are not authenticated to perform the action because of invalid token"
    }
    if (err.name == "TokenExpiredError" && err.message == "jwt expired") {
        status = 401;
        message = "You are not authenticated to perform the action because of the expired token"
    }
    res.status(status).json({
        status: false,
        message: message,
        path: req.path,
        timeStamp: new Date()
    })
}
module.exports = errorMiddleware