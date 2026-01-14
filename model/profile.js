const mongoose = require("mongoose")


const profileSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
        email:{
        type:String,
        required:true,
        unique:true
    },
        age:{
        type:String,
        required:true
    },
        address:{
        type:String,
        required:true
    },
        cast:{
        type:String,
        required:true
    },
        religion:{
        type:String,
        required:true
    },
        job:{
        type:String,
        required:true
    },
        profilePic:{
        type:String,
        required:true
    },
        userId:{
        type:String,
        required:true
    },
})

const profileModel = mongoose.model("profileModel",profileSchema)


module.exports = profileModel