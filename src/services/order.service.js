// src/services/order.service.js
const db = require("../config/db");
const { clearCart } = require("./cart.service");

const createOrder = async (userId) => {
  const [cart] = await db.execute(
    `
    SELECT ci.product_id, ci.quantity, p.price
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.product_id
    WHERE ci.user_id = ?
  `,
    [userId]
  );

  if (cart.length === 0) {
    throw new Error("Giỏ hàng trống");
  }

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const [orderResult] = await db.execute(
    "INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)",
    [userId, totalAmount, "pending"]
  );
  const orderId = orderResult.insertId;

  for (const item of cart) {
    await db.execute(
      "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
      [orderId, item.product_id, item.quantity, item.price]
    );
  }

  await clearCart(userId);
  return orderId;
};

const getOrders = async (userId) => {
  const [orders] = await db.execute(
    `
    SELECT 
      o.order_id,
      o.total_amount,
      o.status,
      o.created_at,
      GROUP_CONCAT(CONCAT(oi.quantity, 'x ', p.name) SEPARATOR ', ') AS items
    FROM orders o
    JOIN order_items oi ON o.order_id = oi.order_id
    JOIN products p ON oi.product_id = p.product_id
    WHERE o.user_id = ?
    GROUP BY o.order_id
    ORDER BY o.created_at DESC
  `,
    [userId]
  );

  return orders;
};

module.exports = { createOrder, getOrders };
