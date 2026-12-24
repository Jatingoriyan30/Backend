import {Router} from "express"
import { sendMessage } from "../controllers/chat.controller.js"
import { identifyUser } from "../middleware/auth.middleware.js"

const chatRouter = Router()

chatRouter.post("/message", identifyUser, sendMessage)

export default chatRouter