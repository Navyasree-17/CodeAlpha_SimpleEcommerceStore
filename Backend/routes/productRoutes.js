const express = require("express");
const Product = require("../models/product");

const router = express.Router();

// Add Product
router.post("/add", async (req, res) => {
    try {
        const product = new Product(req.body);

        await product.save();

        res.status(201).json({
            message: "Product Added Successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
});

// Get All Products
router.get("/", async (req, res) => {
    try {

        const products = await Product.find();

        res.json(products);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
});

// Delete Product
router.delete("/delete/:id", async (req, res) => {
    try {

        await Product.findByIdAndDelete(req.params.id);

        res.json({
            message: "Product Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }
});

module.exports = router;