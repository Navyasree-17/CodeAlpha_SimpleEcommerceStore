const express = require("express");
const Order = require("../models/order");

const router = express.Router();

// Place Order
router.post("/place", async (req, res) => {
    try {
        const order = new Order(req.body);

        await order.save();

        res.status(201).json({
            message: "Order Placed Successfully"
        });
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

// Get All Orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find();

        res.json(orders);
    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

module.exports = router;