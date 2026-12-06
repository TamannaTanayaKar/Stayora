import express from "express"
import { createTripPlan,getMyTrips,getTripById } from "../controllers/trip.controller.js"
import isAuth from "../middlewares/isAuth.js"

const tripRouter = express.Router()

tripRouter.post("/generate", isAuth, createTripPlan)
tripRouter.get("/my-trips", isAuth, getMyTrips)
tripRouter.get("/:id", isAuth, getTripById)

export default tripRouter
