
const express = require("express")
const userController = require("../controller/userController")
const profileController = require("../controller/profileController")
const jwtMiddleware = require("../middleware/jwtMiddleware")
const multerMiddleware = require("../middleware/multerMiddleware")





const roters = new express.Router()
roters.post("/register",userController.registerController)
roters.post("/login",userController.loginController)
roters.post("/addprofiledetails",jwtMiddleware,multerMiddleware.single("profilePic"),profileController.addProfileController)
roters.get("/getprofiledetails",jwtMiddleware,profileController.getProfileDetailsController)
roters.put("/edit/:id/project",jwtMiddleware,multerMiddleware.single("profilePic"),profileController.editProfile)
roters.delete("/delete/:id/profile",jwtMiddleware,profileController.deleteProfileController)




module.exports = roters