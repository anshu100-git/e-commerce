const express = require("express");
const router = express.Router();
const auth = require("../auth/auth.middleware");
const validator = require("../auth/validator")
const {createOrderValidator} = require("../input-validators/schema.validator")
const {createOrder,getMyOrders,getOrderById,updateAddress,cancelOrder
} = require("../controller/order.controller");

router.post("/",validator(createOrderValidator), auth, createOrder);

router.get("/", auth, getMyOrders);

router.get("/:id", auth, getOrderById);

router.put("/:id/address", auth, updateAddress);

router.put("/:id/cancel", auth, cancelOrder);

module.exports = router;