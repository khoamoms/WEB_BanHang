require('../utils/MongooseUtil');
const Models = require('./Models');

const AdminDAO = {
  /**
   * Tìm kiếm tài khoản Admin dựa trên Username và Password
   * @param {string} username 
   * @param {string} password 
   * @returns {Promise<Object|null>} Trả về object admin nếu tìm thấy, ngược lại trả về null
   */
  async selectByUsernameAndPassword(username, password) {
    const query = { username: username, password: password };
    const admin = await Models.Admin.findOne(query);
    return admin;
  }
};

module.exports = AdminDAO;
