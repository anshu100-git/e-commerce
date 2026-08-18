const ApiError = require("../utilise/ApiError")

const isAdmin = async (req, res, next) => {
    try {
        if (!["admin", "super_admin"].includes(req.user.role)) {
            console.log(req.user.role)
            throw new ApiError("Your are not authorized", 403)
        }
        next()
    } catch (err) {
        next(err)
    }
}
module.exports = isAdmin