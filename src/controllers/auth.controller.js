// src/controllers/auth.controller.js
const { register, findByEmail } = require("../services/auth.service");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerCtrl = async (req, res) => {
  try {
    const userId = await register(req.body);
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });
    res.json({ access_token: token });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const loginCtrl = async (req, res) => {
  try {
    const user = await findByEmail(req.body.email);
    if (
      !user ||
      !(await bcrypt.compare(req.body.password, user.password_hash))
    ) {
      return res.status(401).json({ message: "Sai email hoặc mật khẩu" });
    }
    const token = jwt.sign(
      { id: user.user_id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
    res.json({ access_token: token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { registerCtrl, loginCtrl };
