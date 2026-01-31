import { createServer } from "http";
import app from "./app.js"
import { connectDB } from "./infrastructure/database/mongo.js";


const PORT=Number(process.env.PORT)||3114

const server = createServer(app)
const start = async ()=>{
    await connectDB()
    server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  })
}
start()
