const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    tieuDe: {
      type: String,
      required: true,
    },
    noiDung: {
      type: String,
      required: true,
    },
    tacGia: {
      type: mongoose.Schema.Types.ObjectId, // kiểu ObjectId — trỏ đến _id của user
      ref: "User", // tham chiếu đến model User
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Post = mongoose.model("Post", postSchema);

module.exports = Post;