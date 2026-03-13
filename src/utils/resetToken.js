import jwt from "jsonwebtoken";

export const generateResetToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      purpose: "password_reset",
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};

export const verifyResetToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};