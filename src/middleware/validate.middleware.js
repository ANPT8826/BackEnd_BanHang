// src/middleware/validate.middleware.js
const validateRegister = (req, res, next) => {
  const { email, password, full_name } = req.body;
  const errors = [];

  if (!email || !email.includes("@")) errors.push("Email không hợp lệ");
  if (!password || password.length < 6) errors.push("Mật khẩu phải ≥ 6 ký tự");
  if (!full_name) errors.push("Họ tên không được để trống");

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

module.exports = { validateRegister };
