import { Router } from "express"
import isAuth from "../middlewares/isAuth.js"
import { sendMessage,getUserConversations,getConversationById } from "../controllers/assistant.controller.js"

const assistantRouter = Router()
assistantRouter.post("/message", isAuth, sendMessage)
assistantRouter.get("/conversations", isAuth, getUserConversations)
assistantRouter.get("/conversations/:conversationId", isAuth, getConversationById)

export default assistantRouter