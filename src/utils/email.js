const nodemailer = require("nodemailer");

// Tạo transporter — cấu hình server gửi mail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Hàm gửi email cơ bản
const guiEmail = async ({ to, subject, html }) => {
  const mailOptions = {
    from: `"App của tôi" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  };

  await transporter.sendMail(mailOptions);
};

// Template email xác thực tài khoản
const guiEmailXacThuc = async (email, token) => {
  const linkXacThuc = `${process.env.CLIENT_URL}/auth/xac-thuc-email/${token}`;

  await guiEmail({
    to: email,
    subject: "Xác thực tài khoản",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Xác thực tài khoản</h2>
        <p>Cảm ơn bạn đã đăng ký! Click vào link bên dưới để xác thực tài khoản:</p>
        <a 
          href="${linkXacThuc}" 
          style="
            display: inline-block;
            padding: 12px 24px;
            background-color: #4CAF50;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            margin: 16px 0;
          "
        >
          Xác thực tài khoản
        </a>
        <p>Link có hiệu lực trong <strong>24 giờ</strong>.</p>
        <p>Nếu bạn không đăng ký, hãy bỏ qua email này.</p>
      </div>
    `,
  });
};

// Template email quên mật khẩu
const guiEmailQuenMatKhau = async (email, token) => {
  const linkResetPassword = `${process.env.CLIENT_URL}/auth/reset-password/${token}`;

  await guiEmail({
    to: email,
    subject: "Đặt lại mật khẩu",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Đặt lại mật khẩu</h2>
        <p>Bạn vừa yêu cầu đặt lại mật khẩu. Click vào link bên dưới:</p>
        <a 
          href="${linkResetPassword}"
          style="
            display: inline-block;
            padding: 12px 24px;
            background-color: #2196F3;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            margin: 16px 0;
          "
        >
          Đặt lại mật khẩu
        </a>
        <p>Link có hiệu lực trong <strong>1 giờ</strong>.</p>
        <p>Nếu bạn không yêu cầu, hãy bỏ qua email này.</p>
      </div>
    `,
  });
};

module.exports = { guiEmail, guiEmailXacThuc, guiEmailQuenMatKhau };