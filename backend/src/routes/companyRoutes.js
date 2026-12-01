const express = require("express");
const router = express.Router();

const {
  registerCompany,
  getCompany,
  getCompanyByID,
  updateCompany,
} = require("../controllers/companyController");
const { authenticate, authorize } = require("../middlewares/authMiddleware");
const singleUpload = require("../middlewares/multer");

router.post("/register", authenticate, authorize("recruiter"), registerCompany);
router.get("/get", authenticate, authorize("recruiter"), getCompany);
router.get("/get/:id", authenticate, authorize("recruiter"), getCompanyByID);
router.put("/update/:id", authenticate, authorize("recruiter"), singleUpload, updateCompany);

module.exports = router;