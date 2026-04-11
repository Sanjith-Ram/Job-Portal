const express = require("express")
const router = express.Router()

const {applyJobs,getApplicants,getAppliedJobs,updateApplicationStatus} = require("../controllers/applicationController")

const {authenticate,authorize} = require('../middlewares/authMiddleware')

router.post('/apply/:id',authenticate,authorize('candidate'),applyJobs)
router.get('/get',authenticate,getAppliedJobs)
router.get('/:id/applicants',authenticate,getApplicants)
router.post('/status/:id/update',authenticate,authorize('recruiter'),updateApplicationStatus)

module.exports = router