// src/routes/productRoutes.js
const express = require("express");
const router = express.Router();
const products = require("../data/products");

// GET /products - return all products
router.get("/products", (req, res) => {
  res.json(products);
});

// POST /cart - calculate total price
router.post("/cart", (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    return res.status(400).json({ error: "Please provide productId and quantity" });
  }

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const totalPrice = product.price * quantity;

  res.json({
    product: product.name,
    quantity,
    totalPrice,
  });
});

module.exports = router;
