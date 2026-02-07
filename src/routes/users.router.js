import { Router } from "express";
import { UserModel } from "../models/user.model.js";
import { authJWT } from "../middlewares/auth.js";
import { adminOnly } from "../middlewares/roles.js";
import bcrypt from "bcrypt";

const router = Router();


router.get("/", authJWT, adminOnly, async (req, res) => {
  try {
    const users = await UserModel.find().select("-password").lean();
    res.json({ status: "success", payload: users });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});


router.get("/:uid", authJWT, adminOnly, async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.uid).select("-password").lean();
    if (!user) return res.status(404).json({ status: "error", error: "Usuario no encontrado" });
    res.json({ status: "success", payload: user });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});


router.post("/", authJWT, adminOnly, async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;

    if (!first_name || !last_name || !email || age === undefined || !password) {
      return res.status(400).json({ status: "error", error: "Faltan campos obligatorios" });
    }

    const exists = await UserModel.findOne({ email });
    if (exists) return res.status(409).json({ status: "error", error: "Email ya registrado" });

    const user = await UserModel.create({
      first_name,
      last_name,
      email,
      age,
      password, 
      cart: cart ?? null,
      role: role ?? "user",
    });

    res.status(201).json({ status: "success", payload: { id: user._id, email: user.email } });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});


router.put("/:uid", authJWT, adminOnly, async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart, role } = req.body;

   
    const update = { first_name, last_name, email, age, cart, role };
    Object.keys(update).forEach((k) => update[k] === undefined && delete update[k]);

    if (password !== undefined) {
      const saltRounds = 10;
      update.password = bcrypt.hashSync(password, saltRounds);
    }

    
    if (email) {
      const exists = await UserModel.findOne({ email, _id: { $ne: req.params.uid } });
      if (exists) return res.status(409).json({ status: "error", error: "Email ya registrado" });
    }

    const updated = await UserModel.findByIdAndUpdate(req.params.uid, update, { new: true })
      .select("-password")
      .lean();

    if (!updated) return res.status(404).json({ status: "error", error: "Usuario no encontrado" });
    res.json({ status: "success", payload: updated });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});


router.delete("/:uid", authJWT, adminOnly, async (req, res) => {
  try {
    const deleted = await UserModel.findByIdAndDelete(req.params.uid).select("-password").lean();
    if (!deleted) return res.status(404).json({ status: "error", error: "Usuario no encontrado" });
    res.json({ status: "success", payload: deleted });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});

export default router;