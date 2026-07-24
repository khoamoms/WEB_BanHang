// CLI: npm install jsonwebtoken --save
const jwt = require('jsonwebtoken');
const MyConstants = require('./MyConstants');

const JwtUtil = {
  /**
   * Tạo token mới khi user đăng nhập thành công
   */
  genToken(username, password) {
    const token = jwt.sign(
      { username: username, password: password },
      MyConstants.JWT_SECRET,
      { expiresIn: MyConstants.JWT_EXPIRES }
    );
    return token;
  },

  /**
   * Middleware kiểm tra token hợp lệ cho các API bảo mật
   */
  checkToken(req, res, next) {
    // Hỗ trợ lấy token từ cả header 'x-access-token' hoặc 'authorization'
    let token = req.headers['x-access-token'] || req.headers['authorization'];

    if (token) {
      // Trường hợp token có tiền tố "Bearer ", cần cắt chuỗi để lấy phần token thuần
      if (token.startsWith('Bearer ')) {
        token = token.slice(7, token.length);
      }

      jwt.verify(token, MyConstants.JWT_SECRET, (err, decoded) => {
        if (err) {
          return res.json({
            success: false,
            message: 'Token is not valid'
          });
        } else {
          req.decoded = decoded;
          next(); // Hợp lệ thì cho phép đi tiếp vào API chính
        }
      });
    } else {
      return res.json({
        success: false,
        message: 'Auth token is not supplied'
      });
    }
  }
};

module.exports = JwtUtil;