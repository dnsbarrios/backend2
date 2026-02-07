import passport from "passport";

export const authJWT = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (err, user) => {
    if (err) return res.status(500).json({ status: "error", error: err.message });
    if (!user) return res.status(401).json({ status: "error", error: "Token inválido o inexistente" });

    req.user = user;
    next();
  })(req, res, next);
};