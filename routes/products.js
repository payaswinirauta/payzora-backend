const express = require("express");
const router = express.Router();
const Product = require("../models/productModel");

router.get("/", (req, res) => {
  Product.getAllProducts((err, result) => {
    if (err) {
      console.error("Error:", err);
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(result);
    }
  });
});

module.exports = router;
