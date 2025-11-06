// src/routes/cart.routes.js
const express = require("express");
const {
  addItem,
  getCartItems,
  removeItem,
} = require("../controllers/cart.controller");
const auth = require("../middleware/auth.middleware");
const router = express.Router();

router.use(auth); // Tất cả route cần đăng nhập

router.post("/add", addItem);
router.get("/", getCartItems);
router.delete("/remove/:id", removeItem);

module.exports = router;
