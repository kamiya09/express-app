const express = require("express");
const router = express.Router();
const {
  getAllPosts,
  getPostById,
  getPostsByUser,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/post.controller");
const { kiemTraToken } = require("../middlewares/auth.middleware");

router.get("/", getAllPosts);                              // GET /posts — ai cũng xem được
router.get("/:id", getPostById);                          // GET /posts/:id
router.get("/user/:userId", getPostsByUser);              // GET /posts/user/:userId — xem posts của 1 user
router.post("/", kiemTraToken, createPost);               // POST /posts — cần đăng nhập
router.put("/:id", kiemTraToken, updatePost);             // PUT /posts/:id — cần đăng nhập
router.delete("/:id", kiemTraToken, deletePost);          // DELETE /posts/:id — cần đăng nhập

module.exports = router;