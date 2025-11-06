// src/controllers/order.controller.js
const { createOrder, getOrders } = require("../services/order.service");

const placeOrder = async (req, res) => {
  try {
    const orderId = await createOrder(req.user.id);
    res.json({ message: "Đặt hàng thành công", order_id: orderId });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const orders = await getOrders(req.user.id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { placeOrder, getUserOrders };
