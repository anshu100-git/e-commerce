const Category = require("../models/category.module")
const ApiError = require("../utilise/ApiError")

const createCategory = async (req, res, next) => {
    try {
        const data = req.body

        if (!data.name?.trim()) {
            throw new ApiError("Category name is required", 400)
        }

        const existingCategory = await Category.findOne({ name: data.name })

        if (existingCategory) {
            throw new ApiError("Category already exists", 400)
        }

        const category = await Category.create(data)

        res.status(201).json({
            message: "Category created successfully",
            category
        })

    } catch (err) {
        next(err)
    }
}

const getCategory = async (req, res, next) => {
    try {
        const category = await Category.find().sort({ createdAt: -1 })
        const totalCategories = await Category.countDocuments();

        res.status(200).json({
            message: "Categories fetched successfully",
            totalCategories,
            category
        })

    } catch (err) {
        next(err)
    }
}

const getCategoryById = async (req, res, next) => {
    try {
        const categoryId = req.params.id
        const category = await Category.findById(categoryId)

        if (!category) {
            throw new ApiError("Category not found", 404)
        }

        res.status(200).json({
            message: "Category fetched successfully",
            category
        })

    } catch (err) {
        next(err)
    }
}

const updateCategory = async (req, res, next) => {
    try {
        const data = req.body
        const categoryId = req.params.id

        const category = await Category.findByIdAndUpdate(
            categoryId,
            data,
            { new: true }
        )

        if (!category) {
            throw new ApiError("Category not found", 404)
        }

        res.status(200).json({
            message: "Category updated successfully",
            category
        })

    } catch (err) {
        next(err)
    }
}

const deleteCategory = async (req, res, next) => {
    try {
        const categoryId = req.params.id

        const category = await Category.findByIdAndDelete(categoryId)

        if (!category) {
            throw new ApiError("Category not found", 404)
        }

        res.status(200).json({
            message: "Category deleted successfully",
            category
        })

    } catch (err) {
        next(err)
    }
}
module.exports = {
    createCategory,
    getCategory,
    getCategoryById,
    updateCategory,
    deleteCategory,
};