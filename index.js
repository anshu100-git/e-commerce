const express = require("express")
const app = express()
const path = require("path")
app.use("/uploads", express.static(path.join(__dirname, "uploads")))
app.use(express.json())

const userRoute = require("./routes/user.route")
const adminRoute = require("./routes/admin.route")
const productRoute = require("./routes/product .routes")
const categoryRoute = require("./routes/category.route")
const cartRoute = require("./routes/cart.route")
const orderRoute = require("./routes/order.route")

require("dotenv").config()
const dns = require("dns")
dns.setServers(['1.1.1.1', '8.8.8.8'])

const mongoose = require("mongoose")
const connectDB = require("./config/db")
connectDB()

app.use("/users", userRoute)
app.use("/admins", adminRoute)
app.use("/products", productRoute)
app.use("/category", categoryRoute)
app.use("/cart", cartRoute)
app.use("/order", orderRoute)

const errorMiddleware = require("./auth/error.middleware")
app.use(errorMiddleware)
const port = process.env.PORT
app.listen(port, () => {
    console.log(`Server is connected:${port}`)
})