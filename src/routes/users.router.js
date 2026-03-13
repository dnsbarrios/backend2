import { Router } from "express";
import { authJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorization.js";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/users.controller.js";

const router = Router();

router.get("/", authJWT, authorizeRoles("admin"), getAllUsers);
router.get("/:uid", authJWT, authorizeRoles("admin"), getUserById);
router.post("/", authJWT, authorizeRoles("admin"), createUser);
router.put("/:uid", authJWT, authorizeRoles("admin"), updateUser);
router.delete("/:uid", authJWT, authorizeRoles("admin"), deleteUser);

export default router;