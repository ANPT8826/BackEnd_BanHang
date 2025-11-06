// src/services/auth.service.js
const db = require("../config/db");
const bcrypt = require("bcryptjs");

const register = async (data) => {
  const hashed = await bcrypt.hash(data.password, 10);
  const [result] = await db.execute(
    "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)",
    [data.full_name, data.email, hashed, "customer"]
  );
  return result.insertId;
};

const findByEmail = async (email) => {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
    email,
  ]);
  return rows[0];
};

module.exports = { register, findByEmail };
