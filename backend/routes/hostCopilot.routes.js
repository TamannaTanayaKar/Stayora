import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { generateDescription, getListingImprovementsController,hostingInsightsController
 } from "../controllers/hostCopilot.controller.js";

const hostCopilotRouter = express.Router();

hostCopilotRouter.post("/generate-description", isAuth, generateDescription);
hostCopilotRouter.post(
    "/listing-improvements",
    isAuth,
    getListingImprovementsController
);
hostCopilotRouter.get(
    "/hosting-insights",
    isAuth,
    hostingInsightsController
);
export default hostCopilotRouter;