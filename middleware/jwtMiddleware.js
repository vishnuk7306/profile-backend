const jwt = require("jsonwebtoken")

const jwtMiddleware =(req,res,next)=>{
  const token = req.headers["authorization"].split(" ")[1]
  console.log(token);
  try{
    if(token){
        const verifiedUser = jwt.verify(token,process.env.PASSWORD)
        console.log(verifiedUser);
        req.userId = verifiedUser.userId
        next()
        

    }else{
        res.status(403).json("authorization failed token missing")
    }

  }catch(err){
    res.status(404).json(err)
  }
  
}

module.exports = jwtMiddleware