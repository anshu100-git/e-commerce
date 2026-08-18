const jwt = require("jsonwebtoken")
const generateAccessToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET_ACCESS_TOKEN,
        {
            expiresIn: "15m"
        }
    )
}
module.exports = generateAccessToken;