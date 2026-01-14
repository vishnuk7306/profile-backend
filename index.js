const express = require("express")
require("dotenv").config()
const cors = require("cors")
const router = require("./route/router")

const pfServer = express()
pfServer.use(cors())
pfServer.use(express.json())
require("./dbconnection/dbconnection")
pfServer.use(router)
pfServer.use("/upload",express.static("./upload"))

const PORT = 3000 || process.env.PORT

pfServer.listen(PORT,()=>{
    console.log("server started");
    
})

pfServer.get("/",(req,res)=>{
    res.status(200).send("<h1>vishnu k</h1>")
})

