const profileModel = require("../model/profile")

exports.addProfileController= async(req,res)=>{
     const{name,email,age,address,cast,religion,job} = req.body
     const profilePic = req.file.filename
     const userId = req.userId

     try{
        const existingProfile = await profileModel.findOne({email})
        if(existingProfile){
            res.status(403).json("profile alredy existing")
        }else{
            const newProfile = new profileModel({
                name,email,age,address,cast,religion,job,profilePic,userId
            })
            await newProfile.save()
            res.status(200).json(newProfile)
        }

     }catch(err){
        res.status(404).json(err)
     }
}

exports.getProfileDetailsController = async(req,res)=>{
    const userId = req.userId
   try{
     const result = await profileModel.find({userId})
     res.status(200).json(result)

   }catch(err){
    res.status(404).json(err)
   }
}

exports.editProfile= async(req,res)=>{
    const id =  req.params.id
    const {name,email,age,address,cast,religion,job,profilePic} = req.body
    const reuplodedImg = req.file?req.file.filename:profilePic
    const userId = req.userId
    try{
        const result = await profileModel.findByIdAndUpdate({_id:id},{
            name,email,age,address,cast,religion,job,profilePic:reuplodedImg,userId
        },{new:true})
        await result.save()
        res.status(200).json(result)

    }catch(err){
        res.status(404).json(err)
    }
    
}

exports.deleteProfileController= async(req,res)=>{
    const {id} = req.params
    try{
        const result = await profileModel.findByIdAndDelete({_id:id})
        res.status(200).json(result)

    }catch(err){
        req.status(404).json(err)
    }

}