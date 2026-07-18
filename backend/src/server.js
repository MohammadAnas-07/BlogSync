import dotenv from "dotenv"
dotenv.config()

import app from "./app.js"
import connectDB from "./config/db.js"
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const PORT = process.env.PORT || 5000;

const startServer = async ()=>{
    try {
        await connectDB()

         app.listen(PORT, ()=>{
         console.log(`🚀 Server started on port ${PORT}`);
        })
    } catch (error) {
        console.error("Failed to start:" , error.message)
        process.exit(1)
    }
}
startServer()