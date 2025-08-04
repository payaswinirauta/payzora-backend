const express = require("express");
const router = express.Router();
const Cart = require("../models/cartModel");

router.get("/", (req, res) => {
  Cart.getAllCartItems((err, result) => {
    if (err) {
      console.error("Error:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(result);
    }
  });
});

router.post("/", (req, res) => {
  const { product_id, quantity } = req.body;
  Cart.addToCart(product_id, quantity, (err, result) => {
    if (err) {
      console.error("Error:", err);
      res.status(500).json({ error: "Insert failed" });
    } else {
      res.json({ message: "Item added to cart", id: result.insertId });
    }
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  Cart.deleteFromCart(id, (err, result) => {
    if (err) {
      console.error("Error:", err);
      res.status(500).json({ error: "Delete failed" });
    } else {
      res.json({ message: "Item removed from cart" });
    }
  });
});

module.exports = router;

