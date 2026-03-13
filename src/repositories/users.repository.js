import UsersDAO from "../dao/users.dao.js";

export default class UsersRepository {
  constructor() {
    this.dao = new UsersDAO();
  }

  getAllUsers = async () => {
    return await this.dao.getAll();
  };

  getUserById = async (id) => {
    return await this.dao.getById(id);
  };

  getUserByEmail = async (email) => {
    return await this.dao.getByEmail(email);
  };

  createUser = async (userData) => {
    return await this.dao.create(userData);
  };

  updateUser = async (id, userData) => {
    return await this.dao.update(id, userData);
  };

  deleteUser = async (id) => {
    return await this.dao.delete(id);
  };
}