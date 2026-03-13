import UsersRepository from "../repositories/users.repository.js";

export default class UsersService {
  constructor() {
    this.repository = new UsersRepository();
  }

  getAllUsers = async () => {
    return await this.repository.getAllUsers();
  };

  getUserById = async (id) => {
    return await this.repository.getUserById(id);
  };

  getUserByEmail = async (email) => {
    return await this.repository.getUserByEmail(email);
  };

  createUser = async (userData) => {
    return await this.repository.createUser(userData);
  };

  updateUser = async (id, userData) => {
    return await this.repository.updateUser(id, userData);
  };

  deleteUser = async (id) => {
    return await this.repository.deleteUser(id);
  };
}