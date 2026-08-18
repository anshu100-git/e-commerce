const express = require("express")
const router = express.Router()
const {addToCartValidator}=require("../input-validators/schema.validator")
const validator = require("../auth/validator")
const auth = require("../auth/auth.middleware")
const {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    clearCart
} = require("../controller/cart.controller")

router.post("/",validator(addToCartValidator), auth, addToCart)

router.get("/", auth, getCart)

router.put("/:itemId", auth, updateCart)

router.delete("/:itemId", auth, removeFromCart)

router.delete("/", auth, clearCart)

module.exports = router