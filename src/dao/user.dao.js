import User from '../models/User.js';

class UserDAO {
  async create(userData) {
    const user = new User(userData);
    return user.save();
  }

  async findByEmail(email) {
    return User.findOne({ email: email.toLowerCase() });
  }

  async findById(id) {
    return User.findById(id);
  }

  async findByIdWithCart(id) {
    return User.findById(id).select('-password').populate('cart');
  }

  async findAllWithCart() {
    return User.find().select('-password').populate('cart');
  }

  async findByIdAndDelete(id) {
    return User.findByIdAndDelete(id);
  }

  async findByResetToken(token) {
    return User.findOne({ resetPasswordToken: token });
  }
}

export default new UserDAO();

