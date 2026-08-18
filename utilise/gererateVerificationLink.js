const jwt = require("jsonwebtoken")
const generateVerifictionLink = (user) => {
    const token = jwt.sign({
        id: user._id,
        email: user.email,
    },
        process.env.JWT_SECRET_ACCESS_TOKEN,
        {
            expiresIn: "15m",
        })
        console.log(process.env.JWT_SECRET_ACCESS_TOKEN);
    return `${process.env.BASE_URL}/user/verify-email?token=${token}`
    
}
module.exports = generateVerifictionLink