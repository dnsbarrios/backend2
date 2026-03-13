import { Router } from "express";
import { UserModel } from "../models/user.model.js";
import { generateToken } from "../config/jwt.js";
import { authJWT } from "../middlewares/auth.js";
import { userDTO } from "../dtos/user.dto.js";
import UsersService from "../services/users.service.js";
import { generateResetToken } from "../utils/resetToken.js";
import { sendPasswordResetEmail } from "../utils/mailer.js";
import bcrypt from "bcrypt";
import { verifyResetToken } from "../utils/resetToken.js";
const router = Router();
const usersService = new UsersService();

router.post("/register", async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart } = req.body;

    if (!first_name || !last_name || !email || age === undefined || !password) {
      return res.status(400).json({ status: "error", error: "Faltan campos obligatorios" });
    }

    const exists = await UserModel.findOne({ email });
    if (exists) return res.status(409).json({ status: "error", error: "Email ya registrado" });

   
    const user = await UserModel.create({ first_name, last_name, email, age, password, cart });

    return res.status(201).json({
      status: "success",
      payload: { id: user._id, email: user.email }
    });
  } catch (error) {
    return res.status(500).json({ status: "error", error: error.message });
  }
});


router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ status: "error", error: "Email y password son obligatorios" });
    }

    const user = await UserModel.findOne({ email });
    if (!user) return res.status(401).json({ status: "error", error: "Credenciales inválidas" });

    const ok = user.isValidPassword(password);
    if (!ok) return res.status(401).json({ status: "error", error: "Credenciales inválidas" });

    const token = generateToken(user);

    res.cookie(process.env.JWT_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false
    });

    return res.json({ status: "success", message: "Login OK" });
  } catch (error) {
    return res.status(500).json({ status: "error", error: error.message });
  }
});


router.get("/current", authJWT, async (req, res) => {
  return res.json({ status: "success", payload: userDTO(req.user) });
});


router.post("/logout", (req, res) => {
  res.clearCookie(process.env.JWT_COOKIE_NAME);
  return res.json({ status: "success", message: "Logout OK" });
});
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        status: "error",
        error: "Email requerido",
      });
    }

    const user = await usersService.getUserByEmail(email);

    
    if (!user) {
      return res.json({
        status: "success",
        message: "Si el email existe, se envió un enlace de recuperación",
      });
    }

    const token = generateResetToken(user);
    await sendPasswordResetEmail(user.email, token);

    return res.json({
      status: "success",
      message: "Si el email existe, se envió un enlace de recuperación",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
});
router.post("/reset-password", async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        status: "error",
        error: "Token y nueva contraseña requeridos",
      });
    }

    const payload = verifyResetToken(token);

    if (payload.purpose !== "password_reset") {
      return res.status(400).json({
        status: "error",
        error: "Token inválido",
      });
    }

    const user = await usersService.getUserByEmail(payload.email);

    if (!user) {
      return res.status(404).json({
        status: "error",
        error: "Usuario no encontrado",
      });
    }

    const isSamePassword = bcrypt.compareSync(newPassword, user.password);

    if (isSamePassword) {
      return res.status(400).json({
        status: "error",
        error: "La nueva contraseña no puede ser igual a la anterior",
      });
    }

    const hashedPassword = bcrypt.hashSync(newPassword, 10);

    await usersService.updateUser(user._id, { password: hashedPassword });

    return res.json({
      status: "success",
      message: "Contraseña restablecida correctamente",
    });
  } catch (error) {
    return res.status(400).json({
      status: "error",
      error: "Token inválido o expirado",
    });
  }
});

export default router;