const express = require("express")
const router = express.Router()

const {getCategory,getCategoryById} = require("../controller/category.controller")

router.get("/", getCategory)
router.get("/:id", getCategoryById)

module.exports = router