// src/routes/product.routes.js
const express = require("express");
const { getAllCtrl, createCtrl } = require("../controllers/product.controller");
const auth = require("../middleware/auth.middleware");
const allowRoles = require("../middleware/role.middleware");
const router = express.Router();

router.get("/", getAllCtrl);
router.post("/", auth, allowRoles("admin", "seller"), createCtrl);

module.exports = router;
