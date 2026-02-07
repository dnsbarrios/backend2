export const adminOnly = (req, res, next) => {
  if (!req.user) return res.status(401).json({ status: "error", error: "No autenticado" });
  if (req.user.role !== "admin") {
    return res.status(403).json({ status: "error", error: "No autorizado (solo admin)" });
  }
  next();
};