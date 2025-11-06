// src/services/product.service.js
const db = require("../config/db");

const getAll = async () => {
  const [rows] = await db.execute("SELECT * FROM products");
  return rows;
};

const create = async (data) => {
  const { name, price, stock_quantity = 0, category_id, image_url } = data;
  const [result] = await db.execute(
    "INSERT INTO products (name, price, stock_quantity, category_id, image_url) VALUES (?, ?, ?, ?, ?)",
    [name, price, stock_quantity, category_id || null, image_url || null]
  );
  return result.insertId;
};

module.exports = { getAll, create };
