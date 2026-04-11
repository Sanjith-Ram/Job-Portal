const express = require("express")
const router = express.Router()

const {login,logout,register,updateProfile,updateProfilePic} = require("../controllers/userController")
const {authenticate} = require("../middlewares/authMiddleware")
const singleUpload = require("../middlewares/multer")

router.post('/login',login)
router.post('/logout',logout)
router.post('/register',singleUpload,register)
router.post('/updateProfile',authenticate,singleUpload,updateProfile)
router.post('/updateProfilePic',authenticate,singleUpload,updateProfilePic)

module.exports = router