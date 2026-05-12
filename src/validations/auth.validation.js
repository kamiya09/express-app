const Joi = require("joi");

const dangKySchema = Joi.object({
  hoTen: Joi.string().min(2).max(50).required().messages({
    "string.min": "Họ tên phải có ít nhất 2 ký tự!",
    "string.max": "Họ tên không được quá 50 ký tự!",
    "any.required": "Họ tên là bắt buộc!",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Email không hợp lệ!",
    "any.required": "Email là bắt buộc!",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password phải có ít nhất 6 ký tự!",
    "any.required": "Password là bắt buộc!",
  }),
  tuoi: Joi.number().min(0).max(120),
});

const dangNhapSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Email không hợp lệ!",
    "any.required": "Email là bắt buộc!",
  }),
  password: Joi.string().required().messages({
    "any.required": "Password là bắt buộc!",
  }),
});

module.exports = { dangKySchema, dangNhapSchema };