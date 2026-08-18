const Order = require("../models/order.module")
const Cart = require("../models/cart.module")
const ApiError = require("../utilise/ApiError")


const createOrder = async (req, res, next) => {
    try {

        const data = req.body
        const userId = req.user.id

        const cart = await Cart.findOne({ user: userId })
            .populate("items.product")

        if (!cart || cart.items.length === 0) {
            throw new ApiError("Cart is empty", 400)
        }

        let totalAmount = 0
        let orderItems = []

        for (const item of cart.items) {
            const product = item.product;
            // console.log(product)

            if (!product) {
                throw new ApiError("Product not found", 404);
            }

            if (product.stock < item.quantity) {
                throw new ApiError("Product is out of stock", 400);
            }
            totalAmount += item.product.price * item.quantity

            orderItems.push({
                product: item.product._id,
                quantity: item.quantity,
                price: item.product.price
            })
            product.stock = product.stock - item.quantity;
            await product.save();
        }

        const order = await Order.create({
            user: userId,
            items: orderItems,
            totalAmount,
            paymentMethod: data.paymentMethod,
            shippingAddress: data.shippingAddress
        })

        cart.items = []
        await cart.save()

        res.status(201).json({
            message: "Order placed successfully",
            order
        })

    } catch (err) {
        next(err)
    }
}


const getMyOrders = async (req, res, next) => {
    try {

        const orders = await Order.find({ user: req.user.id })
            .populate("items.product")
            .sort({ createdAt: -1 })

        res.status(200).json({
            message: "Orders fetched successfully",
            orders
        })

    } catch (err) {
        next(err)
    }
}

const getOrderById = async (req, res, next) => {
    try {

        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        }).populate("items.product")

        if (!order) {
            throw new ApiError("Order not found", 404)
        }

        res.status(200).json({
            message: "Order fetched successfully",
            order
        })

    } catch (err) {
        next(err)
    }
}

const updateAddress = async (req, res, next) => {
    try {

        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        })

        if (!order) {
            throw new ApiError("Order not found", 404)
        }

        if (order.status !== "Pending") {
            throw new ApiError("Address cannot be updated", 400)
        }

        order.shippingAddress = req.body.shippingAddress

        await order.save()

        res.status(200).json({
            message: "Address updated successfully",
            order
        })

    } catch (err) {
        next(err)
    }
}

const cancelOrder = async (req, res, next) => {
    try {

        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        })

        if (!order) {
            throw new ApiError("Order not found", 404)
        }

        if (order.status !== "Pending") {
            throw new ApiError("Order cannot be cancelled", 400)
        }

        order.status = "Cancelled"

        await order.save()

        res.status(200).json({
            message: "Order cancelled successfully",
            order
        })

    } catch (err) {
        next(err)
    }
}

// ADMIN GET ALL ORDERS
const getAllOrders = async (req, res, next) => {
    try {

        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product")
            .sort({ createdAt: -1 })

        res.status(200).json({
            message: "Orders fetched successfully",
            orders
        })

    } catch (err) {
        next(err)
    }
}

// ADMIN UPDATE STATUS
const updateOrderStatus = async (req, res, next) => {
    try {

        const order = await Order.findById(req.params.id)

        if (!order) {
            throw new ApiError("Order not found", 404)
        }

        order.status = req.body.status

        await order.save()

        res.status(200).json({
            message: "Order status updated successfully",
            order
        })

    } catch (err) {
        next(err)
    }
}

// ADMIN DELETE ORDERS
const deleteOrder = async (req, res, next) => {
    try {

        const order = await Order.findByIdAndDelete(req.params.id)

        if (!order) {
            throw new ApiError("Order not found", 404)
        }

        res.status(200).json({
            message: "Order deleted successfully"
        })

    } catch (err) {
        next(err)
    }
}

module.exports = {
    createOrder,
    getMyOrders,
    getOrderById,
    updateAddress,
    cancelOrder,
    getAllOrders,
    updateOrderStatus,
    deleteOrder
}