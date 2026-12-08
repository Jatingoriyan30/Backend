const express = require("express")
const identifyUser = require("../middlewares/auth.middleware")

const authRouter = express.Router()
const authController = require("../controller/auth.controller")

authRouter.post("/register", authController.registerController)
authRouter.post("/login", authController.loginController)
authRouter.get("/get-me",identifyUser, authController.getUserDetail)
module.exports = authRouter