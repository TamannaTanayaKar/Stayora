import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.route.js"
import cookieParser from "cookie-parser"
import propertyRouter from "./routes/property.routes.js"
import favoriteRouter from "./routes/favorite.routes.js"
import bookingRouter from "./routes/booking.routes.js";
import hostProfileRouter from "./routes/hostProfile.route.js"
import tripRouter from "./routes/trip.routes.js"
import assistantRouter from "./routes/assistant.routes.js"
import hostCopilotRouter from "./routes/hostCopilot.routes.js";
dotenv.config()

const app=express()
const port=process.env.PORT

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://stayora-roan.vercel.app"
    ],
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRouter)
app.use("/api/property",propertyRouter)
app.use("/api/favorites", favoriteRouter)
app.use("/api/booking", bookingRouter);
app.use("/api/host", hostProfileRouter)
app.use("/api/trip", tripRouter)
app.use("/api/assistant", assistantRouter)
app.use("/api/host-copilot", hostCopilotRouter);

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
    connectDb()
})