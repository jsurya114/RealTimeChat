import "dotenv/config"
import express from "express"
import chatRoutes from "./presentation/http/routes/user/chat.routes.js"
import authRoutes from "./presentation/http/routes/user/auth.routes.js"

const app = express()
app.use(express.json())

app.use('/',chatRoutes)
app.use("/auth",authRoutes)

export default app
