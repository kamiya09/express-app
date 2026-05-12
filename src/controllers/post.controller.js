const Post = require("../models/post.model");
const getPagination = require("../utils/pagination");

const getAllPosts = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);

    const tongSoPosts = await Post.countDocuments();

    const posts = await Post.find()
      .populate("tacGia", "hoTen email")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      tongSoPosts,
      tongSoTrang: Math.ceil(tongSoPosts / limit),
      trangHienTai: page,
      limit,
      posts,
    });
  } catch (err) {
    next(err);
  }
};

const getPostsByUser = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req.query);

    const tongSoPosts = await Post.countDocuments({ tacGia: req.params.userId });

    const posts = await Post.find({ tacGia: req.params.userId })
      .populate("tacGia", "hoTen email")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      tongSoPosts,
      tongSoTrang: Math.ceil(tongSoPosts / limit),
      trangHienTai: page,
      limit,
      posts,
    });
  } catch (err) {
    next(err);
  }
};

// Giữ nguyên các hàm còn lại
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("tacGia", "hoTen email");

    if (!post) {
      return res.status(404).json({ message: "Không tìm thấy post!" });
    }

    res.status(200).json(post);
  } catch (err) {
    next(err);
  }
};

const createPost = async (req, res, next) => {
  try {
    const { tieuDe, noiDung } = req.body;

    if (!tieuDe || !noiDung) {
      return res.status(400).json({ message: "Thiếu tieuDe hoặc noiDung!" });
    }

    const postMoi = await Post.create({
      tieuDe,
      noiDung,
      tacGia: req.user.id,
    });

    const postDayDu = await postMoi.populate("tacGia", "hoTen email");
    res.status(201).json(postDayDu);
  } catch (err) {
    next(err);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const { tieuDe, noiDung } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Không tìm thấy post!" });
    }

    if (post.tacGia.toString() !== req.user.id) {
      return res.status(403).json({ message: "Bạn không có quyền sửa post này!" });
    }

    const postCapNhat = await Post.findByIdAndUpdate(
      req.params.id,
      { tieuDe, noiDung },
      { returnDocument: "after" }
    ).populate("tacGia", "hoTen email");

    res.status(200).json(postCapNhat);
  } catch (err) {
    next(err);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Không tìm thấy post!" });
    }

    if (post.tacGia.toString() !== req.user.id) {
      return res.status(403).json({ message: "Bạn không có quyền xóa post này!" });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Xóa post thành công!" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  getPostsByUser,
  createPost,
  updatePost,
  deletePost,
};