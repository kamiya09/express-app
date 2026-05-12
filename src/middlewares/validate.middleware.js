const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false }); // abortEarly: false — báo hết tất cả lỗi cùng lúc

    if (error) {
      const errors = error.details.map((err) => err.message);
      return res.status(400).json({ message: "Dữ liệu không hợp lệ!", errors });
    }

    next(); // dữ liệu hợp lệ → cho đi tiếp
  };
};

module.exports = validate;