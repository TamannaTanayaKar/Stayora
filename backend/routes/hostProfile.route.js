import express from "express"
import isAuth from "../middlewares/isAuth.js"
import upload from "../middlewares/upload.js"
import { registerHost, getHostProfile, updateHostProfile } from "../controllers/hostProfile.controller.js"
const hostProfileRouter = express.Router()

hostProfileRouter.post(
    "/register",
    isAuth,
    upload.single("profileImage"),
    registerHost
)
hostProfileRouter.get(
    "/profile",
    isAuth,
    getHostProfile
)

hostProfileRouter.put(
    "/profile",
    isAuth,
    upload.single("profileImage"),
    updateHostProfile
)

export default hostProfileRouter
