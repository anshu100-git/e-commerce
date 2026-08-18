const jwt = require("jsonwebtoken")
const generateResetToken = (user)=>{
    return jwt.sign({
        id: user._id,
    },process.env.JWT_RESET_PASSWORD_SECRET,{
      expiresIn:"15m"  
    })
    
    const resetLink =
`${process.env.BASE_URL}/users/reset-password?token=${token}`
}
module.exports = generateResetToken