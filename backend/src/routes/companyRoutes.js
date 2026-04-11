const express = require("express")
const router = express.Router()

const { registerCompany,getCompany,getCompanyByID,updateCompany} = require("../controllers/companyController")
const {authenticate} = require('../middlewares/authMiddleware')
const singleUpload = require("../middlewares/multer")

router.post('/register',authenticate,registerCompany)
router.get('/get',authenticate,getCompany)
router.get('/get/:id',authenticate,getCompanyByID)
router.put('/update/:id',authenticate,singleUpload,updateCompany)

module.exports = router