const express = require("express")
const router = express.Router()
const superAdminCreate = require("../auth/superadmin.middlware")
const upload = require("../auth/upload.middleware")
const auth = require("../auth/auth.middleware")
const {productValidator}  =require("../input-validators/schema.validator")
const {categoryValidator}= require("../input-validators/schema.validator")
const {orderValidator}= require("../input-validators/schema.validator")
const validator =  require("../auth/validator")
const isAdmin = require("../auth/isAdmin.middleware")
const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controller/user.controller")

const {
    createCategory,
    updateCategory,
    deleteCategory
} = require("../controller/category.controller")

const {
    createProduct,
    updateProduct,
    deleteProduct,
    replaceProductImage
} = require("../controller/product.controller")

const {
    getAllOrders,
    updateOrderStatus,deleteOrder
} = require("../controller/order.controller")

router.post("/create-superadmin", superAdminCreate)

// FOR USERS

router.get("/users", auth, isAdmin, getAllUsers)

router.get("/users/:id", auth, isAdmin, getUserById)

router.put("/users/:id", auth, isAdmin, updateUser)

router.delete("/users/:id", auth, isAdmin, deleteUser)


// FOR CATEGORY

router.post("/category",validator(categoryValidator), auth, isAdmin, createCategory)

router.put("/category/:id", auth, isAdmin, updateCategory)

router.delete("/category/:id", auth, isAdmin, deleteCategory)


// FOR PRODUCTS

router.post("/products",validator(productValidator), auth, isAdmin, upload.array("images",5), createProduct)
// router.post(
//     "/products",
//     (req, res, next) => {
//         console.log("1. Route reached");
//         next();
//     },
//     auth,
//     (req, res, next) => {
//         console.log("2. Auth passed");
//         next();
//     },
//     isAdmin,
//     (req, res, next) => {
//         console.log("3. Admin passed");
//         next();
//     },
//     upload.array("images", 5),
//     (req, res, next) => {
//         console.log("4. Upload finished");
//         next();
//     },
//     createProduct
// );
router.put("/products/:id", auth, isAdmin ,updateProduct)
router.put("/replaceimages/:id", auth, isAdmin, upload.array("images",1) ,replaceProductImage)

router.delete("/products/:id", auth, isAdmin, deleteProduct)


// FOR ORDER

router.get("/orders",validator(orderValidator), auth, isAdmin, getAllOrders)

router.put("/orders/:id/status", auth, isAdmin, updateOrderStatus)

router.put("/orders/:id", auth, isAdmin, deleteOrder)
module.exports = router