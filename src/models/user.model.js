const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    hoTen: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    tuoi: {
      type: Number,
      default: 0,
    },
    anhDaiDien: {
      type: String,
      default: "",
    },
    // Xác thực email
    daXacThuc: {
      type: Boolean,
      default: false, // mặc định chưa xác thực
    },
    tokenXacThuc: {
      type: String,
      default: "",
    },
    // Quên mật khẩu
    tokenResetPassword: {
      type: String,
      default: "",
    },
    thoiHanResetPassword: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;