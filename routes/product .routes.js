const express = require("express");
const router = express.Router();

const {
    getProducts,
    getProductById
} = require("../controller/product.controller");

const auth = require("../auth/auth.middleware");
const isAdmin = require("../auth/isAdmin.middleware");
const upload = require("../auth/upload.middleware");

// Public Routes
router.get("/", getProducts);
router.get("/:id", getProductById);



module.exports = router;