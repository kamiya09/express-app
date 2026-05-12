const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  uploadAnhDaiDien,
} = require("../controllers/user.controller");
const { kiemTraToken } = require("../middlewares/auth.middleware");
const upload = require("../utils/upload");

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", kiemTraToken, createUser);
router.put("/:id", kiemTraToken, updateUser);
router.delete("/:id", kiemTraToken, deleteUser);

// Upload ảnh đại diện — cần đăng nhập
// upload.single("anhDaiDien") — nhận 1 file, tên field là "anhDaiDien"
router.post("/upload/anh-dai-dien", kiemTraToken, upload.single("anhDaiDien"), uploadAnhDaiDien);

module.exports = router;