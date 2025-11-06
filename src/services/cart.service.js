// src/services/cart.service.js
const db = require("../config/db");

const addToCart = async (userId, productId, quantity = 1) => {
  const [existing] = await db.execute(
    "SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?",
    [userId, productId]
  );

  if (existing.length > 0) {
    await db.execute(
      "UPDATE cart_items SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?",
      [quantity, userId, productId]
    );
  } else {
    await db.execute(
      "INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)",
      [userId, productId, quantity]
    );
  }
};

const getCart = async (userId) => {
  const [items] = await db.execute(
    `
    SELECT 
      ci.cart_item_id,
      ci.product_id,
      ci.quantity,
      p.name,
      p.price,
      p.image_url,
      (ci.quantity * p.price) AS subtotal
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.product_id
    WHERE ci.user_id = ?
  `,
    [userId]
  );

  const total = items.reduce((sum, item) => sum + item.subtotal, 0);
  return { items, total };
};

const removeFromCart = async (userId, cartItemId) => {
  await db.execute(
    "DELETE FROM cart_items WHERE user_id = ? AND cart_item_id = ?",
    [userId, cartItemId]
  );
};

const clearCart = async (userId) => {
  await db.execute("DELETE FROM cart_items WHERE user_id = ?", [userId]);
};

module.exports = { addToCart, getCart, removeFromCart, clearCart };
