const Product = require("../models/Product");

// Add Product
const addProduct = async (req, res) => {
    try {
        const { name, category, price, quantity, minStock } = req.body;

        // Basic validation
        if (!name || !category || price == null || quantity == null || minStock == null) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const product = await Product.create({
            name,
            category,
            price,
            quantity,
            minStock
        });

        res.status(201).json(product);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Products
const getProducts = async (req, res) => {
    try {

        const products = await Product.find().sort({ createdAt: -1 });

        res.status(200).json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Update Product
const updateProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Delete Product
const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Low Stock Products
const getLowStockProducts = async (req, res) => {

    try {

        const products = await Product.find({
            $expr: {
                $lte: ["$quantity", "$minStock"]
            }
        });

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
    getLowStockProducts
};