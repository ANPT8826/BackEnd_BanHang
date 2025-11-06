// src/controllers/cart.controller.js
const {
  addToCart,
  getCart,
  removeFromCart,
} = require("../services/cart.service");

const addItem = async (req, res) => {
  const { product_id, quantity } = req.body;
  const userId = req.user.id;

  if (!product_id || !quantity || quantity < 1) {
    return res
      .status(400)
      .json({ message: "product_id và quantity hợp lệ là bắt buộc" });
  }

  try {
    await addToCart(userId, product_id, quantity);
    res.json({ message: "Đã thêm vào giỏ hàng" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getCartItems = async (req, res) => {
  try {
    const cart = await getCart(req.user.id);
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const removeItem = async (req, res) => {
  const { id } = req.params;
  try {
    await removeFromCart(req.user.id, id);
    res.json({ message: "Đã xóa khỏi giỏ hàng" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addItem, getCartItems, removeItem };
