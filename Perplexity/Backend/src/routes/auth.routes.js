import { Router } from "express";
import { registerValidator, loginValidator } from "../validators/auth.validator.js";
import { register, verifyEmail, login, getMe} from "../controllers/auth.controller.js";
import { identifyUser } from "../middleware/auth.middleware.js";

const authRouter = Router()

authRouter.post("/register", registerValidator, register)

authRouter.post("/login", loginValidator, login)

authRouter.get("/get-me", identifyUser, getMe)

authRouter.get("/verify-email", verifyEmail)

export default authRouter