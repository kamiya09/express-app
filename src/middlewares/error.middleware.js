const multer = require("multer");

const errorHandler = (err, req, res, next) => {
  console.error("Tên lỗi:", err.name);
  console.error("Code lỗi:", err.code);
  console.error("Message lỗi:", err.message);
  console.error("Stack:", err.stack);

  // Lỗi Multer — file quá lớn
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ message: "File quá lớn, tối đa 2MB!" });
    }
    return res.status(400).json({ message: err.message });
  }

  if (err.message.includes("Chỉ được upload")) {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "ID không hợp lệ!" });
  }

  if (err.code === 11000) {
    return res.status(400).json({ message: "Email đã tồn tại!" });
  }

  if (err.name === "JsonWebTokenError") {
    return res.status(403).json({ message: "Token không hợp lệ!" });
  }

  res.status(err.status || 500).json({
    message: err.message || "Lỗi server!",
  });
};

module.exports = errorHandler;