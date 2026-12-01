const mongoose = require("mongoose");
const Company = require("../models/company");
const getDataUri = require("../utils/dataUri");
const cloudinary = require("../utils/cloudinary");

const registerCompany = async (req, res) => {
  try {
    const { companyName } = req.body;
    if (!companyName || !companyName.trim()) {
      return res.status(400).json({
        message: "Company name is required.",
        success: false,
      });
    }
    const trimmedName = companyName.trim();
    let company = await Company.findOne({ name: trimmedName });
    if (company) {
      return res.status(400).json({
        message: "This company is already registered.",
        success: false,
      });
    }
    company = await Company.create({
      name: trimmedName,
      userId: req.id,
    });
    return res.status(201).json({
      message: "Company registered successfully.",
      company,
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

const getCompany = async (req, res) => {
  try {
    const userid = req.id;
    const companies = await Company.find({ userId: userid }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      companies,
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

const getCompanyByID = async (req, res) => {
  try {
    const companyId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }
    if (company.userId.toString() !== req.id.toString()) {
      return res.status(403).json({
        message: "Access denied",
        success: false,
      });
    }
    return res.status(200).json({
      company,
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

const updateCompany = async (req, res) => {
  try {
    const companyId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }

    const existingCompany = await Company.findById(companyId);
    if (!existingCompany) {
      return res.status(404).json({
        message: "Company not found.",
        success: false,
      });
    }

    if (existingCompany.userId.toString() !== req.id.toString()) {
      return res.status(403).json({
        message: "Access denied",
        success: false,
      });
    }

    const { name, description, website, location } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Company name is required.",
        success: false,
      });
    }

    const updatedData = {
      name: name.trim(),
      description: description ?? existingCompany.description,
      website: website ?? existingCompany.website,
      location: location ?? existingCompany.location,
    };

    if (req.file) {
      const fileUri = getDataUri(req.file);
      const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

      if (cloudResponse && cloudResponse.secure_url) {
        updatedData.logo = cloudResponse.secure_url;
      }
    }

    await Company.findByIdAndUpdate(companyId, updatedData, { new: true });

    return res.status(200).json({
      message: "Company information updated.",
      success: true,
    });
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      return res.status(400).json({
        message: "This company name is already registered.",
        success: false,
      });
    }
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};

module.exports = { registerCompany, getCompany, getCompanyByID, updateCompany };
