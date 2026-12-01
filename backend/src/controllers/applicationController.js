const mongoose = require("mongoose");
const Application = require("../models/application");
const Job = require("../models/job");

const applyJobs = async (req, res) => {
  try {
    const userId = req.id;
    const jobId = req.params.id;
    if (!jobId || !mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        message: "Valid job id is required.",
        success: false,
      });
    }
    const applicationExist = await Application.findOne({
      job: jobId,
      applicant: userId,
    });
    if (applicationExist) {
      return res.status(400).json({
        message: "You have already applied for this job",
        success: false,
      });
    }
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }
    const newApplication = await Application.create({
      job: jobId,
      applicant: userId,
    });
    job.applications.push(newApplication._id);
    await job.save();
    return res.status(201).json({
      message: "Job applied successfully.",
      success: true,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

const getAppliedJobs = async (req, res) => {
  try {
    const userId = req.id;
    const applications = await Application.find({ applicant: userId })
      .populate({
        path: "job",
        options: { sort: { createdAt: -1 } },
        populate: {
          path: "company",
          options: { sort: { createdAt: -1 } },
        },
      })
      .sort({ createdAt: -1 });
    return res.status(200).json({
      applications,
      success: true,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

const getApplicants = async (req, res) => {
  try {
    const jobId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(404).json({
        message: "Job not found.",
        success: false,
      });
    }
    const jobApplicants = await Job.findById(jobId).populate({
      path: "applications",
      options: { sort: { createdAt: -1 } },
      populate: {
        path: "applicant",
        select: "-password",
        options: { sort: { createdAt: -1 } },
      },
    });
    if (!jobApplicants) {
      return res.status(404).json({
        message: "Job not found.",
        success: false,
      });
    }
    if (jobApplicants.created_by.toString() !== req.id.toString()) {
      return res.status(403).json({
        message: "Access denied",
        success: false,
      });
    }
    return res.status(200).json({
      jobApplicants,
      success: true,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const applicationId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(404).json({
        message: "Application not found",
        success: false,
      });
    }

    if (!status) {
      return res.status(400).json({
        message: "status is required",
        success: false,
      });
    }

    const normalizedStatus = status.toLowerCase();
    if (!["pending", "accepted", "rejected"].includes(normalizedStatus)) {
      return res.status(400).json({
        message: "Invalid status value.",
        success: false,
      });
    }

    const application = await Application.findById(applicationId).populate("job");
    if (!application) {
      return res.status(404).json({
        message: "Application not found",
        success: false,
      });
    }

    if (application.job?.created_by?.toString() !== req.id.toString()) {
      return res.status(403).json({
        message: "Access denied",
        success: false,
      });
    }

    application.status = normalizedStatus;
    await application.save();

    return res.status(200).json({
      message: "Status updated successfully.",
      success: true,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

module.exports = {
  applyJobs,
  getApplicants,
  getAppliedJobs,
  updateApplicationStatus,
};
