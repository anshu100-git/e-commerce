const mongoose = require("mongoose")

const connectDB = () => {
    mongoose
        .connect(process.env.CONNECTION_STRING)
        .then(() => {
            console.log("✅ MongoDB Connected Successfully")
        })
        .catch((err) => {
            console.log("❌ MongoDB Connection Failed")
            console.error(err)
           
        })
}

module.exports = connectDB