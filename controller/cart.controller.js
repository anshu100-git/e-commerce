const Cart = require("../models/cart.module")
const ApiError = require("../utilise/ApiError")

// Add Product to Cart
const addToCart = async (req, res, next) => {
    try {
        const data = req.body

        let cart = await Cart.findOne({ user: req.user.id })

        if (!cart) {
            cart = await Cart.create({
                user: req.user.id,
                items: [
                    {
                        product: data.product,
                        quantity: data.quantity || 1
                    }
                ]
            })
        } else {
            cart.items.push({
                product: data.product,
                quantity: data.quantity || 1
            })

            await cart.save()
        }

        res.status(201).json({
            message: "Product added to cart",
            cart
        })

    } catch (err) {
        next(err)
    }
}


const getCart = async (req, res, next) => {
    try {
        const userId = req.user.id
        const cart = await Cart.findOne({ user: userId })
            .populate("items.product")

        if (!cart) {
            throw new ApiError("Cart not found", 404)
        }

        res.status(200).json({
            message: "Cart fetched successfully",
            cart
        })

    } catch (err) {
        next(err)
    }
}

// Update Quantity
const updateCart = async (req, res, next) => {
    try {

        const data = req.body
        const userId = req.user.id
        const cart = await Cart.findOne({ user: userId })

        if (!cart) {
            throw new ApiError("Cart not found", 404)
        }

        const item = cart.items.id(req.params.itemId)

        if (!item) {
            throw new ApiError("Item not found", 404)
        }

        item.quantity = data.quantity

        await cart.save()

        res.status(200).json({
            message: "Cart updated successfully",
            cart
        })

    } catch (err) {
        next(err)
    }
}

// Remove Product
const removeFromCart = async (req, res, next) => {
    try {
        const userId = req.user.id

        const cart = await Cart.findOne({ user: userId })

        if (!cart) {
            throw new ApiError("Cart not found", 404)
        }

        cart.items = cart.items.filter(
            item => item._id.toString() !== req.params.itemId
        )

        await cart.save()

        res.status(200).json({
            message: "Product removed from cart"
        })

    } catch (err) {
        next(err)
    }
}

// Clear Cart
const clearCart = async (req, res, next) => {
    try {

        await Cart.findOneAndUpdate(
            { user: req.user.id },
            { items: [] }
        )

        res.status(200).json({
            message: "Cart cleared successfully"
        })

    } catch (err) {
        next(err)
    }
}

module.exports = {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    clearCart
}