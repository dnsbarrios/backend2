import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";
import { initializePassport } from "./config/passport.js";
import sessionsRouter from "./routes/sessions.router.js";
import usersRouter from "./routes/users.router.js";
import cartsRouter from "./routes/carts.router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api/users", usersRouter);

// passport
initializePassport();
app.use(passport.initialize());

// routes
app.use("/api/sessions", sessionsRouter);
app.use("/api/carts", cartsRouter);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/reset-password", (req, res) => {
  const { token } = req.query;

  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Restablecer contraseña</title>
    </head>
    <body style="font-family: Arial; max-width: 500px; margin: 40px auto;">
      <h2>Restablecer contraseña</h2>
      <form id="resetForm">
        <input
          type="password"
          id="newPassword"
          placeholder="Nueva contraseña"
          required
          style="width: 100%; padding: 10px; margin-bottom: 10px;"
        />
        <button type="submit" style="padding: 10px 20px;">
          Cambiar contraseña
        </button>
      </form>

      <p id="message"></p>

      <script>
        const form = document.getElementById("resetForm");
        const message = document.getElementById("message");
        const token = "${token}";

        form.addEventListener("submit", async (e) => {
          e.preventDefault();

          const newPassword = document.getElementById("newPassword").value;

          const response = await fetch("/api/sessions/reset-password", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ token, newPassword })
          });

          const data = await response.json();

          if (data.status === "success") {
            message.textContent = "Contraseña restablecida correctamente";
          } else {
            message.textContent = data.error || "Error al restablecer contraseña";
          }
        });
      </script>
    </body>
    </html>
  `);
});

export default app;