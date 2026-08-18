const ratelimit = require("express-rate-limit");

const loginlimit = ratelimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        status: false,
        message: "Too many login attempts. Please try again later."
    }
})

const forgetPasswordlimit = ratelimit({
    windowMs: 15 * 60 * 1000,
    max: 3,
    message: {
        status: false,
        message: "too many attempts. please try again later"
    }
})



const resetPasswordlimit = ratelimit({
    windowMs : 15 * 60 * 1000,
    max : 3 ,
    message : {
        status : false ,
        message : "too many attempts. please try again later"
    }
})

const refreshTokenlimit = ratelimit({
    windowMs : 1 * 60 * 1000,
    max : 30,
    message : {
        status : false,
        message : " too many attempts, please try again later"
    }
})


const registerlimit = ratelimit({
    windowMs : 60 * 60 * 1000,
    max : 20 ,
    message : {
        status : false,
        message : "too many attempts , "
    }
})
module.exports = {
    loginlimit,
    forgetPasswordlimit,
    resetPasswordlimit,
    refreshTokenlimit,
    registerlimit
}