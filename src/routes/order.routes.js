// src/routes/order.routes.js
const express = require("express");
const {
  placeOrder,
  getUserOrders,
} = require("../controllers/order.controller");
const auth = require("../middleware/auth.middleware");
const router = express.Router();

router.use(auth);

router.post("/create", placeOrder);
router.get("/", getUserOrders);

module.exports = router;
