const ApiError = require("../utilise/ApiError")
const superAdmin = async (req, res, next) => {
    try {
        const token = req.header("REGISTER_SECRET")
        if (!token || token != process.env.REGISTER_SECRET) {
            throw new ApiError("token not found", 404)
        }
        next()
    } catch (err) {
        next(err)
    }
}
module.exports = superAdmin