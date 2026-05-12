const User = require("../models/user.model");

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user!" });
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { hoTen, email, tuoi } = req.body;

    if (!hoTen || !email) {
      return res.status(400).json({ message: "Thiếu hoTen hoặc email!" });
    }

    const userMoi = await User.create({ hoTen, email, tuoi });
    res.status(201).json(userMoi);
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { hoTen, email, tuoi } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { hoTen, email, tuoi },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user!" });
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user!" });
    }

    res.status(200).json({ message: "Xóa user thành công!" });
  } catch (err) {
    next(err);
  }
};

// Upload ảnh đại diện
const uploadAnhDaiDien = async (req, res, next) => {
  try {
    // req.file — thông tin file vừa upload, do multer cung cấp
    if (!req.file) {
      return res.status(400).json({ message: "Chưa chọn file ảnh!" });
    }

    // Tạo URL truy cập ảnh
    const urlAnh = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    // Cập nhật anhDaiDien trong database
    const user = await User.findByIdAndUpdate(
      req.user.id, // lấy id từ token
      { anhDaiDien: urlAnh },
      { returnDocument: "after" }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user!" });
    }

    res.status(200).json({
      message: "Upload ảnh thành công!",
      anhDaiDien: urlAnh,
      user,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  uploadAnhDaiDien,
};