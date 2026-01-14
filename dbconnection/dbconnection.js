
const mongoose = require("mongoose")

const DBCONNECTION = process.env.DBCONNECTIONSTRING

mongoose.connect(DBCONNECTION).then(()=>{
    console.log("dbConnection successfull");
    
})