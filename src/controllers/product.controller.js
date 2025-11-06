// src/controllers/product.controller.js
const { getAll, create } = require("../services/product.service");

const getAllCtrl = async (req, res) => {
  const products = await getAll();
  res.json(products);
};

const createCtrl = async (req, res) => {
  try {
    const id = await create(req.body);
    res.json({ product_id: id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getAllCtrl, createCtrl };
