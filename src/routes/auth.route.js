const express = require("express");
const router = express.Router();
const {
  dangKy,
  xacThucEmail,
  dangNhap,
  quenMatKhau,
  resetMatKhau,
} = require("../controllers/auth.controller");
const validate = require("../middlewares/validate.middleware");
const { dangKySchema, dangNhapSchema } = require("../validations/auth.validation");

router.post("/dang-ky", validate(dangKySchema), dangKy);
router.get("/xac-thuc-email/:token", xacThucEmail);
router.post("/dang-nhap", validate(dangNhapSchema), dangNhap);
router.post("/quen-mat-khau", quenMatKhau);
router.post("/reset-mat-khau/:token", resetMatKhau);

module.exports = router;