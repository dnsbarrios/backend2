import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";
import { initializePassport } from "./config/passport.js";
import sessionsRouter from "./routes/sessions.router.js";
import usersRouter from "./routes/users.router.js";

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

app.get("/health", (req, res) => res.json({ status: "ok" }));

export default app;