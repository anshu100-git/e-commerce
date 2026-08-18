const nodemailer = require("nodemailer")
require("dotenv").config()
// console.log(process.env.GMAIL_USER_MAIL,process.env.GMAIL_USER_PASSWORD)
const transport = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.GMAIL_USER_MAIL,
        pass:process.env.GMAIL_USER_PASSWORD
    }
})
module.exports= transport