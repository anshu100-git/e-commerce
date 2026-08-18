const joi = require("joi")
const adminValidator = joi.object({
    name: joi.string().trim().required(),
    phone: joi.string().trim().length(10).required(),
    email: joi.string().trim().email().required(),
    password: joi.string().trim().min(8).max(12).required(),
})
const registerValidator = joi.object({
    name: joi.string().trim().required(),
    phone: joi.string().trim().length(10).required(),
    email: joi.string().trim().email().required(),
    password: joi.string().trim().min(8).max(12).required(),
    role: joi.string().default("customer")
})
const loginValidator = joi.object({
    email: joi.string().trim().email().required(),
    password: joi.string().trim().min(8).max(12).required(),
})
const productValidator = joi.object({
    name: joi.string().trim().required(),
    description: joi.string().trim().required(),
    price: joi.number().positive().required(),
    stock: joi.number().integer().min(0).default(0),
    category: joi.string().hex().length(24).required()
})
const addToCartValidator = joi.object({
    product: joi.string().hex().length(24).required(),
    quantity: joi.number().integer().min(1).default(1)
})
const categoryValidator = joi.object({
    name: joi.string().trim().required()
})
const createOrderValidator = joi.object({
    paymentMethod: joi.string().valid("COD", "Online").required(),
    shippingAddress: joi.string().trim().min(5).max(500).required()
})
module.exports ={ adminValidator,  registerValidator,loginValidator,productValidator,addToCartValidator,categoryValidator,createOrderValidator}
    
