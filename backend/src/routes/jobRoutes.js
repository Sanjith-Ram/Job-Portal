const express = require("express");
const router = express.Router();

const { authenticate, authorize } = require("../middlewares/authMiddleware");
const {
  postJob,
  getAdminJobs,
  getAllJobs,
  getJobsById,
  getCompanyJobs,
} = require("../controllers/jobController");

router.post("/post", authenticate, authorize("recruiter"), postJob);
router.get("/get", getAllJobs);
router.get("/getAdminJobs", authenticate, authorize("recruiter"), getAdminJobs);
router.get("/get/:id", getJobsById);
router.get("/company/:id", authenticate, authorize("recruiter"), getCompanyJobs);

module.exports = router;