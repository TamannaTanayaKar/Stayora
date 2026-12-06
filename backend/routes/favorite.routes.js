import express from "express"
import isAuth from "../middlewares/isAuth.js"
import {
    getFavorites,
    toggleFavorite
} from "../controllers/favorite.controller.js"

const favoriteRouter = express.Router()

favoriteRouter.get("/", isAuth, getFavorites)
favoriteRouter.post("/toggle", isAuth, toggleFavorite)

export default favoriteRouter
