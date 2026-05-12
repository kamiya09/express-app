const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto"); // module có sẵn của Node, không cần cài
const User = require("../models/user.model");
const { guiEmailXacThuc, guiEmailQuenMatKhau } = require("../utils/email");

// Đăng ký — gửi email xác thực
const dangKy = async (req, res, next) => {
  try {
    const { hoTen, email, password, tuoi } = req.body;

    if (!hoTen || !email || !password) {
      return res.status(400).json({ message: "Thiếu hoTen, email hoặc password!" });
    }

    const userDaTonTai = await User.findOne({ email });
    if (userDaTonTai) {
      return res.status(400).json({ message: "Email đã tồn tại!" });
    }

    const passwordDaMaHoa = await bcrypt.hash(password, 10);

    // Tạo token xác thực email — dùng crypto tạo chuỗi ngẫu nhiên
    const tokenXacThuc = crypto.randomBytes(32).toString("hex");

    const userMoi = await User.create({
      hoTen,
      email,
      password: passwordDaMaHoa,
      tuoi,
      tokenXacThuc,
    });

    // Gửi email xác thực
    await guiEmailXacThuc(email, tokenXacThuc);

    res.status(201).json({
      message: "Đăng ký thành công! Vui lòng kiểm tra email để xác thực tài khoản.",
      user: {
        id: userMoi._id,
        hoTen: userMoi.hoTen,
        email: userMoi.email,
        daXacThuc: userMoi.daXacThuc,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Xác thực email
const xacThucEmail = async (req, res, next) => {
  try {
    const { token } = req.params;

    // Tìm user có token này
    const user = await User.findOne({ tokenXacThuc: token });

    if (!user) {
      return res.status(400).json({ message: "Token không hợp lệ!" });
    }

    // Cập nhật user đã xác thực
    user.daXacThuc = true;
    user.tokenXacThuc = ""; // xóa token sau khi dùng
    await user.save();

    res.status(200).json({ message: "Xác thực email thành công! Bạn có thể đăng nhập." });
  } catch (err) {
    next(err);
  }
};

// Đăng nhập — kiểm tra đã xác thực chưa
const dangNhap = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Thiếu email hoặc password!" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Email hoặc password không đúng!" });
    }

    // Kiểm tra đã xác thực email chưa
    if (!user.daXacThuc) {
      return res.status(401).json({ message: "Vui lòng xác thực email trước khi đăng nhập!" });
    }

    const passwordDung = await bcrypt.compare(password, user.password);
    if (!passwordDung) {
      return res.status(401).json({ message: "Email hoặc password không đúng!" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      message: "Đăng nhập thành công!",
      token,
      user: {
        id: user._id,
        hoTen: user.hoTen,
        email: user.email,
        daXacThuc: user.daXacThuc,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Quên mật khẩu — gửi email reset
const quenMatKhau = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Vui lòng nhập email!" });
    }

    const user = await User.findOne({ email });

    // Không báo user có tồn tại hay không — bảo mật hơn
    if (!user) {
      return res.status(200).json({ message: "Nếu email tồn tại, bạn sẽ nhận được hướng dẫn." });
    }

    // Tạo token reset password
    const tokenReset = crypto.randomBytes(32).toString("hex");

    // Lưu token và thời hạn 1 giờ
    user.tokenResetPassword = tokenReset;
    user.thoiHanResetPassword = Date.now() + 60 * 60 * 1000; // 1 giờ
    await user.save();

    // Gửi email
    await guiEmailQuenMatKhau(email, tokenReset);

    res.status(200).json({ message: "Nếu email tồn tại, bạn sẽ nhận được hướng dẫn." });
  } catch (err) {
    next(err);
  }
};

// Reset mật khẩu
const resetMatKhau = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: "Vui lòng nhập password mới!" });
    }

    // Tìm user có token và còn hạn
    const user = await User.findOne({
      tokenResetPassword: token,
      thoiHanResetPassword: { $gt: Date.now() }, // token còn hạn
    });

    if (!user) {
      return res.status(400).json({ message: "Token không hợp lệ hoặc đã hết hạn!" });
    }

    // Cập nhật password mới
    user.password = await bcrypt.hash(password, 10);
    user.tokenResetPassword = ""; // xóa token sau khi dùng
    user.thoiHanResetPassword = null;
    await user.save();

    res.status(200).json({ message: "Đặt lại mật khẩu thành công! Bạn có thể đăng nhập." });
  } catch (err) {
    next(err);
  }
};

module.exports = { dangKy, xacThucEmail, dangNhap, quenMatKhau, resetMatKhau };