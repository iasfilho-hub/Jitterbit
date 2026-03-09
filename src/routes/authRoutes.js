import { Router } from "express";
import AuthController from "../controllers/AuthController.js";

export const authRouter = new Router()

authRouter.post('/register', AuthController.register)
authRouter.post('/login', AuthController.login)