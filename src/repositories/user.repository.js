import userDAO from '../dao/user.dao.js';

class UserRepository {
  async createUser(userData) {
    return userDAO.create(userData);
  }

  async getUserByEmail(email) {
    return userDAO.findByEmail(email);
  }

  async getUserById(id) {
    return userDAO.findById(id);
  }

  async getUserByIdWithCart(id) {
    return userDAO.findByIdWithCart(id);
  }

  async getAllUsersWithCart() {
    return userDAO.findAllWithCart();
  }

  async deleteUser(id) {
    return userDAO.findByIdAndDelete(id);
  }

  async getUserByResetToken(token) {
    return userDAO.findByResetToken(token);
  }

  async saveUser(user) {
    return user.save();
  }
}

export default new UserRepository();

