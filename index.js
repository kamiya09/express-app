const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(helmet());
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: "Quá nhiều request, vui lòng thử lại sau!" },
});
app.use(limiter);

// KHÔNG đặt express.json() trước — multer tự xử lý multipart/form-data
app.use((req, res, next) => {
  if (req.is("multipart/form-data")) {
    return next(); // bỏ qua express.json() với request upload file
  }
  express.json()(req, res, next); // chỉ parse JSON với request thường
});

// Cho phép truy cập file tĩnh
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Kết nối MongoDB thành công!"))
  .catch((err) => console.log("Kết nối MongoDB thất bại:", err));

const authRoute = require("./src/routes/auth.route");
const userRoute = require("./src/routes/user.route");
const postRoute = require("./src/routes/post.route");

app.use("/auth", authRoute);
app.use("/users", userRoute);
app.use("/posts", postRoute);

app.get("/", (req, res) => {
  res.send("Server đang chạy!");
});

const errorHandler = require("./src/middlewares/error.middleware");
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});