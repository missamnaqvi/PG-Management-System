import { getImage } from "../aws/s3/getObjectS3.js";
import Resident from "../models/schema/residentSchema.js";

export const getResidentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // Find resident by ID
    const resident = await Resident.findById(id);

    if (!resident) {
      return res.status(404).json({
        success: false,
        message: "Resident not found",
      });
    }

    // Get URLs for uploaded files from S3 (conditionally fetch only if filename is available)
    const passportImageURL = resident.passportSizeFileImage
      ? await getImage(`profilePictures/${resident.passportSizeFileImage}`)
      : null;

    const aadharCardURL = resident.aadharCardFileName
      ? await getImage(`aadharCards/${resident.aadharCardFileName}`)
      : null;

    const policeVerificationCertificateURL =
      resident.policeVerificationCertificateFileName
        ? await getImage(
            `policeCertificates/${resident.policeVerificationCertificateFileName}`
          )
        : null;

    const lastCollegeFeesReceiptURL = resident.lastCollegeFeesReceiptFileName
      ? await getImage(
          `collegeReceipts/${resident.lastCollegeFeesReceiptFileName}`
        )
      : null;

    // Construct resident response object
    const residentDetails = {
      firstName: resident.firstName,
      lastName: resident.lastName,
      email: resident.email,
      residentMobileNumber: resident.residentMobileNumber,
      dob: resident.dob,
      courseName: resident.courseName,
      semester: resident.semester,
      fatherName: resident.fatherName,
      fatherMobileNumber: resident.fatherMobileNumber,
      motherName: resident.motherName,
      medicalHistory: resident.medicalHistory,
      address: resident.address,
      city: resident.city,
      district: resident.district,
      state: resident.state,
      zipcode: resident.zipcode,
      extraCurricularActivities: resident.extraCurricularActivities || null,
      vehicleNumber: resident.vehicleNumber || null,
      lastCollege: resident.lastCollege || null,
      status: resident.status,
      isActive: resident.isActive,

      // Attach S3 file URLs
      passportImageURL,
      aadharCardURL,
      policeVerificationCertificateURL,
      lastCollegeFeesReceiptURL,
    };

    return res.status(200).json({
      success: true,
      message: "Resident details retrieved successfully",
      data: residentDetails,
    });
  } catch (error) {
    console.error("Error fetching resident details:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      details: error.message,
    });
  }
};

export const getAllResidents = async (req, res) => {
  try {
    const residents = await Resident.find(); // Fetch all residents
    res.status(200).json({
      success: true,
      message: "All residents retrieved successfully",
      data: residents,
    });
  } catch (error) {
    console.error("Error fetching residents:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
