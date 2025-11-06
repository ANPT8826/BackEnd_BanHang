// src/routes/auth.routes.js
const express = require("express");
const { registerCtrl, loginCtrl } = require("../controllers/auth.controller");
const { validateRegister } = require("../middleware/validate.middleware");
const router = express.Router();

router.post("/register", validateRegister, registerCtrl);
router.post("/login", loginCtrl);

module.exports = router;
