const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Tự động tạo thư mục uploads/ nếu chưa có
const uploadDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // dùng đường dẫn tuyệt đối thay vì "uploads/"
  },
  filename: (req, file, cb) => {
    const tenFile = Date.now() + "-" + file.originalname;
    cb(null, tenFile);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Chỉ được upload file ảnh (jpeg, png, jpg, webp)!"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});

module.exports = upload;