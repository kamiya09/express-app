const jwt = require("jsonwebtoken");

const kiemTraToken = (req, res, next) => {
  // Lấy token từ header
  const authHeader = req.headers["authorization"];

  // Header phải có dạng: "Bearer eyJhbGci..."
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Bạn chưa đăng nhập!" });
  }

  // Tách lấy token (bỏ chữ "Bearer ")
  const token = authHeader.split(" ")[1];

  try {
    // Kiểm tra token có hợp lệ không
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Lưu thông tin user vào req để dùng ở controller
    req.user = decoded;

    next(); // token hợp lệ → cho đi tiếp
  } catch (err) {
    return res.status(403).json({ message: "Token không hợp lệ hoặc đã hết hạn!" });
  }
};

module.exports = { kiemTraToken };