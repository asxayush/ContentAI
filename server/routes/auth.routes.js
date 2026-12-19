import express from "express";
import { createUser, getCurrentUser, login, logout } from "../controllers/auth.controller.js";
import { isAuth } from "../middleware/isAuth.js";

const authRouter = express.Router()

authRouter.post("/signup", createUser)

authRouter.post("/login", login)

authRouter.get("/logout", logout)

authRouter.get("/get-user", isAuth, getCurrentUser)

export default authRouter