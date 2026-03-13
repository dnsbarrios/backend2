import UsersService from "../services/users.service.js";
import bcrypt from "bcrypt";

const usersService = new UsersService();

export const getAllUsers = async (req, res) => {
  try {
    const users = await usersService.getAllUsers();
    res.json({ status: "success", payload: users });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await usersService.getUserById(req.params.uid);
    if (!user) {
      return res.status(404).json({ status: "error", error: "Usuario no encontrado" });
    }
    res.json({ status: "success", payload: user });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;

    if (!first_name || !last_name || !email || age === undefined || !password) {
      return res.status(400).json({ status: "error", error: "Faltan campos obligatorios" });
    }

    const exists = await usersService.getUserByEmail(email);
    if (exists) {
      return res.status(409).json({ status: "error", error: "Email ya registrado" });
    }

    const user = await usersService.createUser({
      first_name,
      last_name,
      email,
      age,
      password,
      cart: cart ?? null,
      role: role ?? "user",
    });

    res.status(201).json({
      status: "success",
      payload: { id: user._id, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;

    const updateData = { first_name, last_name, email, age, cart, role };
    Object.keys(updateData).forEach((key) => updateData[key] === undefined && delete updateData[key]);

    if (email) {
      const existingUser = await usersService.getUserByEmail(email);
      if (existingUser && existingUser._id.toString() !== req.params.uid) {
        return res.status(409).json({ status: "error", error: "Email ya registrado" });
      }
    }

    if (password !== undefined) {
      updateData.password = bcrypt.hashSync(password, 10);
    }

    const updatedUser = await usersService.updateUser(req.params.uid, updateData);
    if (!updatedUser) {
      return res.status(404).json({ status: "error", error: "Usuario no encontrado" });
    }

    res.json({ status: "success", payload: updatedUser });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const deletedUser = await usersService.deleteUser(req.params.uid);
    if (!deletedUser) {
      return res.status(404).json({ status: "error", error: "Usuario no encontrado" });
    }

    res.json({ status: "success", payload: deletedUser });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
};