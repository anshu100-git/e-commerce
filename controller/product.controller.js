const Product = require("../models/product.module")
const ApiError = require("../utilise/ApiError")
const Category = require("../models/category.module")
const cloudinary = require("cloudinary")

const createProduct = async (req, res, next) => {
    //  console.log(req.files);
     
    try {
        const data = req.body

        if (!data.name?.trim()) {
            throw new ApiError("Product name is required", 400)
        }

        if (!data.description?.trim()) {
            throw new ApiError("Description is required", 400)
        }

        if (!data.price || data.price < 0) {
            throw new ApiError("Price is required", 400)
        }

        if (!data.stock && data.stock !== 0) {
            throw new ApiError("Stock is required", 400)
        }

        if (!data.category?.trim()) {
            throw new ApiError("Category is required", 400)
        }

        if (!req.files || req.files.length === 0) {
            throw new ApiError("At least one product image is required", 400)
        }

        const images = []

        for (const file of req.files) {
            images.push({
                url: file.path,
                public_id: file.filename
            })
        }

        data.images = images

        const product = await Product.create(data)
        // console.log(product)
        res.status(201).json({
            message: "Product created successfully",
            product,
        })

    } catch (err) {
        next(err)
    }
}

const getProducts = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1
        const limit = Number(req.query.limit) || 5
        const name = req.query.name || ""
        const category = req.query.category || ""
        const skip = (page - 1) * limit
        let filter = {}


        if (req.query.name) {
            filter.name = {
                $regex: req.query.name,
                $options: "i"
            }
        }

        if (req.query.category) {

            const category = await Category.findOne({
                name: {
                    $regex: req.query.category,
                    $options: "i"
                }
            })

            if (!category) {
                throw new ApiError("Category not found", 404)
            }

            filter.category = category._id
        }

        const sort = req.query.sort

        const products = await Product.find(filter)
            .skip(skip)
            .limit(limit).sort(sort).select(
                "name price stock category image"
            )
        const totalProducts = await Product.countDocuments(filter)

        res.status(200).json({
            message: "Products fetched successfully",
            totalProducts,
            currentPage: page,
            products
        })

    } catch (err) {
        next(err)
    }
}


const getProductById = async (req, res, next) => {
    try {

        const product = await Product.findById(req.params.id)

        if (!product) {
            throw new ApiError("Product not found", 404)
        }

        res.status(200).json({
            message: "Product fetched successfully",
            product,
        })

    } catch (err) {
        next(err)
    }
}


const updateProduct = async (req, res, next) => {
    try {
        
        const data = req.body
        const productId = req.params.id
        
        const product = await Product.findByIdAndUpdate(
            productId,
            data,
            { new: true }
        )

        if (!product) {
            throw new ApiError("Product not found", 404)
        }

        res.status(200).json({
            message: "Product updated successfully",
            product,
        })

    } catch (err) {
        next(err)
    }
}
const replaceProductImage = async (req, res, next) => {
    try {

        const productId = req.params.id;
        const { imageIndex } = req.body;

        // Image uploaded or not
        if (!req.files || req.files.length === 0) {
            throw new ApiError("Image is required", 400);
        }

        // Find Product
        const product = await Product.findById(productId);

        if (!product) {
            throw new ApiError("Product not found", 404);
        }

        // Convert string into number
        const index = Number(imageIndex);

        // Validate index
        if (
            isNaN(index) ||
            index < 0 ||
            index >= product.images.length
        ) {
            throw new ApiError("Invalid image index", 400);
        }

        // Delete old image from Cloudinary
        await cloudinary.uploader.destroy(
            product.images[index].public_id
        );

        // New uploaded image
        const newImage = req.files[0];

        // Replace old image
        product.images[index] = {
            url: newImage.path,
            public_id: newImage.filename
        };

        // Save changes
        await product.save();

        res.status(200).json({
            message: "Image replaced successfully",
            product
        });

    } catch (err) {
        next(err);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        const productId = req.params.id
        const product = await Product.findByIdAndDelete(productId)

        if (!product) {
            throw new ApiError("Product not found", 404)
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product
        })

    } catch (err) {
        next(err)
    }
}

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    replaceProductImage,
}