// CLI: npm install nodemailer --save
const nodemailer = require('nodemailer');
const MyConstants = require('./MyConstants');

// Cấu hình transporter để kết nối tới dịch vụ mail (Hotmail/Outlook)
const transporter = nodemailer.createTransport({
  service: 'hotmail',
  auth: {
    user: MyConstants.EMAIL_USER,
    pass: MyConstants.EMAIL_PASS
  }
});

const EmailUtil = {
  /**
   * Gửi email xác thực tài khoản
   * @param {string} email - Địa chỉ email người nhận
   * @param {string} id - ID tài khoản cần kích hoạt
   * @param {string} token - Mã token kích hoạt
   */
  send(email, id, token) {
    // Sử dụng Template Literals giúp chuỗi text xuống dòng sạch sẽ hơn
    const text = `Thanks for signing up, please input these informations to activate your account:\n\t .id: ${id}\n\t .token: ${token}`;

    return new Promise((resolve, reject) => {
      const mailOptions = {
        from: MyConstants.EMAIL_USER,
        to: email,
        subject: 'Signup | Verification',
        text: text
      };

      transporter.sendMail(mailOptions, (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve(true);
        }
      });
    });
  }
};

module.exports = EmailUtil;