import { Router } from "express";
import { authJWT } from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/authorization.js";
import TicketsService from "../services/tickets.service.js";

const router = Router();
const ticketsService = new TicketsService();

router.post("/:cid/purchase", authJWT, authorizeRoles("user", "admin"), async (req, res) => {
  try {
    const { cid } = req.params;

    const result = await ticketsService.purchaseCart(cid, req.user.email);

    res.json({
      status: "success",
      payload: result,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message,
    });
  }
});

export default router;