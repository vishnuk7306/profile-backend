const userModel = require("../model/user")
const jwt = require("jsonwebtoken")


exports.registerController= async(req,res)=>{
    const {username,userEmail,userPassword} = req.body
    const existingUser = await userModel.findOne({userEmail})
    try{
        if(existingUser){
            res.status(403).json("user already exist")

        }else{
            const newUser = new userModel({
                username,userEmail,userPassword
            })
            await newUser.save()
            res.status(200).json(newUser)

        }

    }catch(err){
        res.status(404).json(err)
    }

}

exports.loginController= async(req,res)=>{
    const {userEmail,userPassword} = req.body
    const existingUser = await userModel.findOne({userEmail,userPassword})
    try{
         if(existingUser){
             const token = jwt.sign({userId:existingUser._id},process.env.PASSWORD)
             res.status(200).json({users:existingUser,token})
         }else{
            res.status(403).json("incorrect email or password")
         }
    }catch(err){
        res.status(404).json(err)
    }
}