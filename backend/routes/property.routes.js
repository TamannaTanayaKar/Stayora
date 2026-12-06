import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { createProperty, getAllProperties, getPropertyById,getMyProperties,getPropertiesByType } from "../controllers/property.controller.js"
import upload from "../middlewares/upload.js"
const propertyRouter=express.Router()

propertyRouter.post('/create',
    isAuth,
    upload.array("images",5),
    createProperty)
propertyRouter.get('/getAllProperties',getAllProperties)
propertyRouter.get('/getPropertyById/:id',getPropertyById)
propertyRouter.get('/myProperties', isAuth, getMyProperties)
propertyRouter.get('/type/:type',getPropertiesByType)

export default propertyRouter