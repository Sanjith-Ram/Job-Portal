const mongoose = require("mongoose");
const Job = require("../models/job");
const Company = require("../models/company");

const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      salary,
      location,
      jobType,
      experience,
      position,
      companyId,
    } = req.body;
    const userId = req.id;

    if (
      !title?.trim() ||
      !description?.trim() ||
      !requirements?.trim() ||
      salary === undefined ||
      salary === "" ||
      !location?.trim() ||
      !jobType?.trim() ||
      experience === undefined ||
      experience === "" ||
      position === undefined ||
      position === "" ||
      !companyId
    ) {
      return res.status(400).json({
        message: "Please fill all the fields",
        success: false,
      });
    }

    const parsedSalary = Number(salary);
    const parsedExperience = Number(experience);
    const parsedPosition = Number(position);

    if (
      !Number.isFinite(parsedSalary) ||
      parsedSalary < 0 ||
      !Number.isFinite(parsedExperience) ||
      parsedExperience < 0 ||
      !Number.isFinite(parsedPosition) ||
      parsedPosition < 1
    ) {
      return res.status(400).json({
        message: "Salary, experience, and positions must be valid numbers.",
        success: false,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    if (company.userId.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "Access denied",
        success: false,
      });
    }

    const job = await Job.create({
      title: title.trim(),
      description: description.trim(),
      requirements: requirements
        .split(",")
        .map((reqItem) => reqItem.trim())
        .filter(Boolean),
      salary: parsedSalary,
      location: location.trim(),
      jobType: jobType.trim(),
      experienceLevel: parsedExperience,
      position: parsedPosition,
      company: companyId,
      created_by: userId,
    });
    res.status(201).json({
      message: "New Job Created Successfully",
      job,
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


const getAllJobs = async (req, res) => {
  try {
    const keyword = (req.query.keyword || "").trim();
    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const query = escapedKeyword
      ? {
          $or: [
            { title: { $regex: escapedKeyword, $options: "i" } },
            { description: { $regex: escapedKeyword, $options: "i" } },
          ],
        }
      : {};

    const jobs = await Job.find(query)
      .populate("company")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      jobs,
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


const getJobsById = async (req, res) => {
  try {
    const jobId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }
    const job = await Job.findById(jobId).populate({ path: "applications" });
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }
    return res.status(200).json({
      job,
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

const getAdminJobs = async (req, res) => {
  try {
    const adminId = req.id;
    const jobs = await Job.find({ created_by: adminId })
      .populate({ path: "company" })
      .sort({ createdAt: -1 });
    return res.status(200).json({
      jobs,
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

const getCompanyJobs = async (req, res) => {
  try {
    const companyId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    if (company.userId.toString() !== req.id.toString()) {
      return res.status(403).json({
        message: "Access denied",
        success: false,
      });
    }

    const jobs = await Job.find({ company: companyId })
      .populate("company")
      .populate("applications")
      .sort({ createdAt: -1 });
    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (e) {
    console.log(e);
    return res.status(500).json({ message: "Something went wrong", success: false });
  }
};

module.exports = { getAdminJobs, getAllJobs, getJobsById, postJob, getCompanyJobs };
