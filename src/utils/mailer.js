import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";



const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export const sendPasswordResetEmail = async (email, token) => {
  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: email,
    subject: "Recuperación de contraseña",
    html: `
      <h2>Recuperación de contraseña</h2>
      <p>Hacé click en el siguiente botón para restablecer tu contraseña:</p>
      <a href="${resetLink}" style="
        display:inline-block;
        padding:10px 20px;
        background-color:#007bff;
        color:white;
        text-decoration:none;
        border-radius:5px;
      ">
        Restablecer contraseña
      </a>
      <p>Este enlace expirará en 1 hora.</p>
    `,
  });
};