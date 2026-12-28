
import Shop from "../../models/Shop.js";

import {
  configureCloudinary,
  uploadToCloudinary,
  deleteCloudinaryImage,
} from "../../config/cloudinary.js";
import { cloudinary } from "../../config/cloudinary.js";

import Category from "../../models/category.js";
import FoodItem from "../../models/FoodItem.js";

//CREATE SHOP
export const createShop = async (req, res) => {
  let uploadedLicence = null;
  let uploadedKitchen = null;
  let uploadedAddressProof = null;

  try {
    // 1. CHECK AUTHENTICATION

    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Please login as a shop owner",
      });
    }

    // 2. GET FORM DATA

    const {
      shopName,
      shopType,
      description,

      ownerName,
      personalPhone,
      personalEmail,
      dateOfBirth,
      gender,

      personalAddressLine1,
      personalAddressLine2,
      personalCity,
      personalState,
      personalPincode,
      personalCountry,

      phone,
      email,

      address,
      city,
      state,
      pincode,
      country,
      deliveryLocations,

      openingTime,
      closingTime,

      addressProofType,
    } = req.body;

    // 3. GET FILES

    const licenceFile = req.files?.licenceImage?.[0];
    const kitchenFile = req.files?.kitchenImage?.[0];
    const addressProofFile = req.files?.addressProofImage?.[0];

    // 4. VALIDATE REQUIRED FIELDS

    const requiredFields = {
      shopName,
      shopType,
      description,
      ownerName,
      personalPhone,
      personalEmail,
      dateOfBirth,
      gender,
      personalAddressLine1,
      personalCity,
      personalState,
      personalPincode,
      personalCountry,
      phone,
      email,
      address,
      city,
      state,
      pincode,
      country,
      deliveryLocations,
      openingTime,
      closingTime,
      addressProofType,
    };

    const missingFields = Object.entries(requiredFields)
      .filter(([, value]) =>
        value === undefined ||
        value === null ||
        !String(value).trim()
      )
      .map(([key]) => key);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
        missingFields,
      });
    }

    // 5. VALIDATE SHOP TYPE

    if (!["cloud-kitchen", "home-kitchen"].includes(shopType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid shop type",
      });
    }

    // 6. VALIDATE PHONE NUMBERS

    if (!/^[0-9]{10}$/.test(personalPhone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid personal mobile number",
      });
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid business mobile number",
      });
    }

    // 7. VALIDATE PINCODES

    if (!/^[0-9]{6}$/.test(pincode.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid kitchen PIN code",
      });
    }

    if (!/^[0-9]{6}$/.test(personalPincode.trim())) {
      return res.status(400).json({
        success: false,
        message: "Invalid residential PIN code",
      });
    }

    // 8. VALIDATE EMAILS

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !emailRegex.test(personalEmail.trim()) ||
      !emailRegex.test(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid email addresses",
      });
    }

    // 9. VALIDATE DATE OF BIRTH

    const dob = new Date(dateOfBirth);

    if (
      Number.isNaN(dob.getTime()) ||
      dob >= new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid date of birth",
      });
    }

    // 10. VALIDATE GENDER

    if (!["male", "female", "other"].includes(gender.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender",
      });
    }

    // 11. VALIDATE ADDRESS PROOF TYPE

    const allowedProofTypes = [
      "aadhaar-card",
      "voter-id",
      "driving-licence",
      "passport",
    ];

    if (!allowedProofTypes.includes(addressProofType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid address proof type",
      });
    }

    // 12. VALIDATE DOCUMENTS

    if (!licenceFile || !kitchenFile || !addressProofFile) {
      return res.status(400).json({
        success: false,
        message: "Please upload all three required documents",
      });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    const files = [
      licenceFile,
      kitchenFile,
      addressProofFile,
    ];

    for (const file of files) {
      if (!allowedTypes.includes(file.mimetype)) {
        return res.status(400).json({
          success: false,
          message: "Only JPG, PNG and WEBP images are allowed",
        });
      }

      if (file.size > 5 * 1024 * 1024) {
        return res.status(400).json({
          success: false,
          message: "Each image must be smaller than 5 MB",
        });
      }

      if (!file.buffer) {
        return res.status(400).json({
          success: false,
          message: "Image upload buffer is missing. Check Multer memory storage.",
        });
      }
    }

    // 13. PARSE DELIVERY LOCATIONS

    const parsedDeliveryLocations = deliveryLocations
      .split(",")
      .map((location) => location.trim())
      .filter(Boolean);

    if (parsedDeliveryLocations.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one delivery location",
      });
    }

    // 14. CHECK EXISTING SHOP

    const existingShop = await Shop.findOne({
      ownerId: req.user._id,
      shopName: shopName.trim(),
    });

    if (existingShop) {
      return res.status(409).json({
        success: false,
        message: "You have already registered a shop with this name",
      });
    }

    // 15. CONFIGURE CLOUDINARY

    configureCloudinary();

    // 16. UPLOAD DOCUMENTS TO CLOUDINARY

    uploadedLicence = await uploadToCloudinary(
      licenceFile.buffer,
      "tiffinbox/shops/licences"
    );

    uploadedKitchen = await uploadToCloudinary(
      kitchenFile.buffer,
      "tiffinbox/shops/kitchens"
    );

    uploadedAddressProof = await uploadToCloudinary(
      addressProofFile.buffer,
      "tiffinbox/shops/address-proofs"
    );

    // 17. CREATE SHOP DOCUMENT

    const shop = await Shop.create({
      ownerId: req.user._id,

      // KITCHEN DETAILS

      shopName: shopName.trim(),
      shopType,
      description: description.trim(),

      // OWNER INFORMATION

      ownerName: ownerName.trim(),

      personalInformation: {
        phone: personalPhone.trim(),
        email: personalEmail.toLowerCase().trim(),
        dateOfBirth: dob,
        gender: gender.toLowerCase(),
      },

      // RESIDENTIAL ADDRESS

      residentialAddress: {
        addressLine1: personalAddressLine1.trim(),
        addressLine2: personalAddressLine2?.trim() || "",
        city: personalCity.trim(),
        state: personalState.trim(),
        pincode: personalPincode.trim(),
        country: personalCountry.trim(),
      },

      // BUSINESS CONTACT

      phone: phone.trim(),
      email: email.toLowerCase().trim(),

      // KITCHEN ADDRESS

      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      country: country.trim(),

      // DELIVERY LOCATIONS

      deliveryLocations: parsedDeliveryLocations,

      // OPERATING HOURS

      openingTime,
      closingTime,

      // FOOD SAFETY LICENCE

      licenceImage: {
        url: uploadedLicence.url,
        publicId: uploadedLicence.publicId,
      },

      // KITCHEN PHOTOGRAPH

      kitchenImage: {
        url: uploadedKitchen.url,
        publicId: uploadedKitchen.publicId,
      },

      // ADDRESS VERIFICATION

      addressProofType,

      addressProofImage: {
        url: uploadedAddressProof.url,
        publicId: uploadedAddressProof.publicId,
      },

      // ADMIN VERIFICATION

      verificationStatus: "pending",
      approvalStatus: "pending",
    });

    // 18. SUCCESS RESPONSE

    return res.status(201).json({
      success: true,
      message:
        "Shop registration submitted successfully. Your documents are awaiting admin verification and approval.",

      shop: {
        _id: shop._id,
        shopName: shop.shopName,
        ownerName: shop.ownerName,
        email: shop.email,
        phone: shop.phone,
        verificationStatus: shop.verificationStatus,
        approvalStatus: shop.approvalStatus,
        createdAt: shop.createdAt,
      },
    });

  } catch (error) {
    console.error("Create Shop Error:", error);

    // 19. CLEANUP CLOUDINARY IMAGES IF CREATION FAILS

    const uploadedImages = [
      uploadedLicence?.publicId,
      uploadedKitchen?.publicId,
      uploadedAddressProof?.publicId,
    ];

    await Promise.all(
      uploadedImages
        .filter(Boolean)
        .map(async (publicId) => {
          try {
            await deleteCloudinaryImage(publicId);
          } catch (deleteError) {
            console.error(
              "Cloudinary cleanup error:",
              deleteError.message
            );
          }
        })
    );

    // MONGOOSE VALIDATION ERROR

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Shop validation failed",
        errors: Object.values(error.errors).map(
          (err) => err.message
        ),
      });
    }

    // DUPLICATE KEY ERROR

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A shop with these details already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create shop",
      error: error.message,
    });
  }
};


// Parse delivery locations
const parseDeliveryLocations = (locations) => {
  if (!locations) return [];

  if (Array.isArray(locations)) {
    return locations.map((item) => String(item).trim()).filter(Boolean);
  }

  const value = String(locations).trim();

  if (!value) return [];

  try {
    const parsed = JSON.parse(value);

    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item).trim()).filter(Boolean);
    }
  } catch {
    // Support comma-separated or newline-separated input
  }

  return value
    .split(/[,\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
};


// shop approval 

export const checkShopApplicationStatus = async (req, res) => {
  try {
    // Find the latest shop created by the logged-in owner
    const shop = await Shop.findOne({
      ownerId: req.user._id,
    })
      .select(
        "shopName shopType approvalStatus rejectionReason adminRemarks createdAt reviewedAt"
      )
      .sort({ createdAt: -1 });

    // No shop application found
    if (!shop) {
      return res.status(200).json({
        success: true,
        hasShop: false,
        status: "not_submitted",
        navigateTo: "/owner/setup",
        message: "You have not submitted a shop application yet.",
      });
    }

    // Application is approved
    if (shop.approvalStatus === "approved") {
      return res.status(200).json({
        success: true,
        hasShop: true,
        isApproved: true,
        status: "approved",
        navigateTo: "/owner/dashboard",
        message: "Your shop has been approved. Welcome to TiffinBox!",
        shop,
      });
    }

    // Application is pending
    if (shop.approvalStatus === "pending") {
      return res.status(200).json({
        success: true,
        hasShop: true,
        isApproved: false,
        status: "pending",
        navigateTo: null,
        message: "Your shop application is waiting for admin approval.",
        shop,
      });
    }

    // Application is rejected
    if (shop.approvalStatus === "rejected") {
      return res.status(200).json({
        success: true,
        hasShop: true,
        isApproved: false,
        status: "rejected",
        navigateTo: null,
        message: "Your shop application has been rejected.",
        rejectionReason: shop.rejectionReason || "",
        adminRemarks: shop.adminRemarks || "",
        shop,
      });
    }

    // Admin has requested changes
    if (shop.approvalStatus === "changes_requested") {
      return res.status(200).json({
        success: true,
        hasShop: true,
        isApproved: false,
        status: "changes_requested",
        navigateTo: null,
        message: "Admin has requested changes to your shop application.",
        rejectionReason: shop.rejectionReason || "",
        adminRemarks: shop.adminRemarks || "",
        shop,
      });
    }

    // Suspended shop
    if (shop.approvalStatus === "suspended") {
      return res.status(200).json({
        success: true,
        hasShop: true,
        isApproved: false,
        status: "suspended",
        navigateTo: null,
        message: "Your shop has been suspended. Please contact support.",
        adminRemarks: shop.adminRemarks || "",
        shop,
      });
    }

    // Unexpected status
    return res.status(400).json({
      success: false,
      message: "Unknown shop approval status.",
      currentStatus: shop.approvalStatus,
    });

  } catch (error) {
    console.error("Check Shop Application Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to check shop application status.",
    });
  }
};



// get shop profile at the time of shop creation if already exits 


export const getShopProfile = async (req, res) => {
  try {
    const { shopId } = req.params;

    const shop = await Shop.findOne({
      _id: shopId,
      ownerId: req.user._id,
    }).populate("ownerId", "name email phone");

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found or you do not have access",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Shop profile fetched successfully",
      shop,
    });
  } catch (error) {
    console.error("Get Shop Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch shop profile",
    });
  }
};

// updateShopProfile at the time of creation if application rejected  

export const updateShopProfile = async (req, res) => {
  let uploadedLicence = null;
  let uploadedKitchen = null;
  let uploadedAddressProof = null;

  try {
    const { shopId } = req.params;

    // 1. FIND SHOP BELONGING TO LOGGED-IN OWNER
    const shop = await Shop.findOne({
      _id: shopId,
      ownerId: req.user._id,
    });

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found or you do not have access",
      });
    }

    // 2. GET FORM DATA
    const {
      shopName,
      shopType,
      description,

      ownerName,
      personalPhone,
      personalEmail,
      dateOfBirth,
      gender,

      personalAddressLine1,
      personalAddressLine2,
      personalCity,
      personalState,
      personalPincode,
      personalCountry,

      phone,
      email,

      address,
      city,
      state,
      pincode,
      country,
      deliveryLocations,

      openingTime,
      closingTime,

      addressProofType,
    } = req.body;

    // 3. GET UPLOADED FILES
    const licenceFile = req.files?.licenceImage?.[0];
    const kitchenFile = req.files?.kitchenImage?.[0];
    const addressProofFile = req.files?.addressProofImage?.[0];

    const newFiles = [
      licenceFile,
      kitchenFile,
      addressProofFile,
    ].filter(Boolean);

    // 4. VALIDATE FILES
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    for (const file of newFiles) {
      if (!allowedTypes.includes(file.mimetype)) {
        return res.status(400).json({
          success: false,
          message: "Only JPG, PNG and WEBP images are allowed",
        });
      }

      if (file.size > 5 * 1024 * 1024) {
        return res.status(400).json({
          success: false,
          message: "Each image must be smaller than 5 MB",
        });
      }

      if (!file.buffer) {
        return res.status(400).json({
          success: false,
          message: "Image upload buffer is missing",
        });
      }
    }

    // 5. VALIDATE SHOP TYPE
    if (
      shopType !== undefined &&
      !["cloud-kitchen", "home-kitchen"].includes(shopType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid shop type",
      });
    }

    // 6. VALIDATE PHONE NUMBERS
    if (
      personalPhone !== undefined &&
      !/^[0-9]{10}$/.test(personalPhone.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid personal mobile number",
      });
    }

    if (
      phone !== undefined &&
      !/^[0-9]{10}$/.test(phone.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid business mobile number",
      });
    }

    // 7. VALIDATE PINCODES
    if (
      pincode !== undefined &&
      !/^[0-9]{6}$/.test(pincode.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid kitchen PIN code",
      });
    }

    if (
      personalPincode !== undefined &&
      !/^[0-9]{6}$/.test(personalPincode.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid residential PIN code",
      });
    }

    // 8. VALIDATE EMAILS
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      personalEmail !== undefined &&
      !emailRegex.test(personalEmail.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid personal email",
      });
    }

    if (
      email !== undefined &&
      !emailRegex.test(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid business email",
      });
    }

    // 9. VALIDATE DATE OF BIRTH
    let parsedDOB;

    if (dateOfBirth !== undefined && dateOfBirth !== "") {
      parsedDOB = new Date(dateOfBirth);

      if (
        Number.isNaN(parsedDOB.getTime()) ||
        parsedDOB >= new Date()
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid date of birth",
        });
      }
    }

    // 10. VALIDATE GENDER
    if (
      gender !== undefined &&
      !["male", "female", "other"].includes(gender.toLowerCase())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender",
      });
    }

    // 11. VALIDATE ADDRESS PROOF TYPE
    const allowedProofTypes = [
      "aadhaar-card",
      "voter-id",
      "driving-licence",
      "passport",
    ];

    if (
      addressProofType !== undefined &&
      !allowedProofTypes.includes(addressProofType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid address proof type",
      });
    }

    // 12. PREPARE DELIVERY LOCATIONS
    let parsedDeliveryLocations;

    if (deliveryLocations !== undefined) {
      if (Array.isArray(deliveryLocations)) {
        parsedDeliveryLocations = deliveryLocations;
      } else {
        try {
          parsedDeliveryLocations = JSON.parse(deliveryLocations);

          if (!Array.isArray(parsedDeliveryLocations)) {
            throw new Error("Not an array");
          }
        } catch {
          parsedDeliveryLocations = deliveryLocations
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
        }
      }

      if (parsedDeliveryLocations.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Provide at least one delivery location",
        });
      }
    }

    // 13. PREPARE SHOP FIELD UPDATES
    const textFields = [
      "shopName",
      "shopType",
      "description",
      "ownerName",
      "phone",
      "email",
      "address",
      "city",
      "state",
      "pincode",
      "country",
      "openingTime",
      "closingTime",
      "addressProofType",
    ];

    const updates = {};

    textFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] =
          typeof req.body[field] === "string"
            ? req.body[field].trim()
            : req.body[field];
      }
    });

    if (parsedDeliveryLocations !== undefined) {
      updates.deliveryLocations = parsedDeliveryLocations;
    }

    // 14. UPDATE PERSONAL INFORMATION
    if (!shop.personalInformation) {
      shop.personalInformation = {};
    }

    if (personalPhone !== undefined) {
      shop.personalInformation.phone = personalPhone.trim();
    }

    if (personalEmail !== undefined) {
      shop.personalInformation.email =
        personalEmail.toLowerCase().trim();
    }

    if (parsedDOB) {
      shop.personalInformation.dateOfBirth = parsedDOB;
    }

    if (gender !== undefined) {
      shop.personalInformation.gender = gender.toLowerCase();
    }

    // 15. UPDATE RESIDENTIAL ADDRESS
    if (!shop.residentialAddress) {
      shop.residentialAddress = {};
    }

    const residentialFields = {
      addressLine1: personalAddressLine1,
      addressLine2: personalAddressLine2,
      city: personalCity,
      state: personalState,
      pincode: personalPincode,
      country: personalCountry,
    };

    Object.entries(residentialFields).forEach(([key, value]) => {
      if (value !== undefined) {
        shop.residentialAddress[key] = value.trim();
      }
    });

    // 16. CHECK WHETHER DETAILS HAVE CHANGED
    const sensitiveFields = [
      "shopName",
      "ownerName",
      "shopType",
      "phone",
      "email",
      "address",
      "city",
      "state",
      "pincode",
      "addressProofType",
    ];

    const sensitiveChanged = sensitiveFields.some((field) => {
      if (updates[field] === undefined) return false;

      return (
        String(updates[field]).trim() !==
        String(shop[field] ?? "").trim()
      );
    });

    const personalSensitiveChanged =
      (personalPhone !== undefined &&
        personalPhone.trim() !==
          String(shop.personalInformation?.phone ?? "").trim()) ||
      (personalEmail !== undefined &&
        personalEmail.toLowerCase().trim() !==
          String(shop.personalInformation?.email ?? "").trim()) ||
      (personalAddressLine1 !== undefined &&
        personalAddressLine1.trim() !==
          String(shop.residentialAddress?.addressLine1 ?? "").trim()) ||
      (personalCity !== undefined &&
        personalCity.trim() !==
          String(shop.residentialAddress?.city ?? "").trim()) ||
      (personalState !== undefined &&
        personalState.trim() !==
          String(shop.residentialAddress?.state ?? "").trim()) ||
      (personalPincode !== undefined &&
        personalPincode.trim() !==
          String(shop.residentialAddress?.pincode ?? "").trim());

    const verificationChanged =
      sensitiveChanged ||
      personalSensitiveChanged ||
      newFiles.length > 0;

    // 17. UPLOAD NEW IMAGES TO CLOUDINARY
    if (newFiles.length > 0) {
      configureCloudinary();
    }

    if (licenceFile) {
      uploadedLicence = await uploadToCloudinary(
        licenceFile.buffer,
        "tiffinbox/shops/licences"
      );
    }

    if (kitchenFile) {
      uploadedKitchen = await uploadToCloudinary(
        kitchenFile.buffer,
        "tiffinbox/shops/kitchens"
      );
    }

    if (addressProofFile) {
      uploadedAddressProof = await uploadToCloudinary(
        addressProofFile.buffer,
        "tiffinbox/shops/address-proofs"
      );
    }

    // 18. SAVE OLD IMAGE IDS FOR CLEANUP
    const oldImageIds = [];

    if (uploadedLicence && shop.licenceImage?.publicId) {
      oldImageIds.push(shop.licenceImage.publicId);
      shop.licenceImage = {
        url: uploadedLicence.url,
        publicId: uploadedLicence.publicId,
      };
    }

    if (uploadedKitchen && shop.kitchenImage?.publicId) {
      oldImageIds.push(shop.kitchenImage.publicId);
      shop.kitchenImage = {
        url: uploadedKitchen.url,
        publicId: uploadedKitchen.publicId,
      };
    }

    if (
      uploadedAddressProof &&
      shop.addressProofImage?.publicId
    ) {
      oldImageIds.push(shop.addressProofImage.publicId);
      shop.addressProofImage = {
        url: uploadedAddressProof.url,
        publicId: uploadedAddressProof.publicId,
      };
    }

    // 19. APPLY SHOP FIELD UPDATES
    Object.assign(shop, updates);

    // 20. RESET VERIFICATION WHEN REQUIRED
    if (
      shop.approvalStatus === "rejected" ||
      (shop.approvalStatus === "approved" && verificationChanged)
    ) {
      shop.verificationStatus = "pending";
      shop.approvalStatus = "pending";
      shop.adminRemarks =
        "Application updated. Awaiting admin re-verification.";
      shop.reviewedBy = undefined;
      shop.reviewedAt = undefined;
    }

    // 21. SAVE SHOP
    await shop.save();

    // 22. DELETE OLD IMAGES AFTER SUCCESSFUL SAVE
    await Promise.all(
      oldImageIds.map(async (publicId) => {
        try {
          await deleteCloudinaryImage(publicId);
        } catch (error) {
          console.error(
            "Old Cloudinary image cleanup failed:",
            error.message
          );
        }
      })
    );

    // 23. SUCCESS RESPONSE
    return res.status(200).json({
      success: true,
      message:
        shop.approvalStatus === "pending"
          ? "Shop application updated successfully and is awaiting admin review"
          : "Shop profile updated successfully",
      shop,
    });

  } catch (error) {
    console.error("Update Shop Profile Error:", error);

    // CLEANUP NEWLY UPLOADED IMAGES IF UPDATE FAILS
    const uploadedImages = [
      uploadedLicence?.publicId,
      uploadedKitchen?.publicId,
      uploadedAddressProof?.publicId,
    ];

    await Promise.all(
      uploadedImages.filter(Boolean).map(async (publicId) => {
        try {
          await deleteCloudinaryImage(publicId);
        } catch (deleteError) {
          console.error(
            "Cloudinary cleanup error:",
            deleteError.message
          );
        }
      })
    );

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Shop validation failed",
        errors: Object.values(error.errors).map(
          (err) => err.message
        ),
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate shop details",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update shop profile",
      error: error.message,
    });
  }
};



// my shop apis  at my shop page 

export const getMyShops = async (req, res) => {
  try {
    const shops = await Shop.find({
      ownerId: req.user._id,
    })
      .select(
        "_id shopName ownerName city state shopType approvalStatus verificationStatus"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Shops fetched successfully",
      shops,
    });
  } catch (error) {
    console.error("GET MY SHOPS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch shops",
    });
  }
};


// update my shop  profile 
export const updateMyShopProfile = async (req, res) => {
  let uploadedKitchen = null;
  let uploadedLicence = null;

  try {
    // 1. FIND SHOP
    const { shopId } = req.params;

    const shop = await Shop.findOne({
      _id: shopId,
      ownerId: req.user._id,
    });

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found or access denied",
      });
    }

    // 2. EXTRACT FORM DATA
    const {
      shopName,
      ownerName,
      shopType,
      description,
      phone,
      email,
      address,
      city,
      state,
      pincode,
      deliveryLocations,
      openingTime,
      closingTime,
    } = req.body;

    // 3. VALIDATE SHOP TYPE
    if (
      shopType !== undefined &&
      !["cloud-kitchen", "home-kitchen"].includes(shopType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid shop type",
      });
    }

    // 4. VALIDATE PHONE
    if (
      phone !== undefined &&
      !/^[0-9]{10}$/.test(phone.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid mobile number",
      });
    }

    // 5. VALIDATE EMAIL
    if (
      email !== undefined &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
    }

    // 6. VALIDATE PINCODE
    if (
      pincode !== undefined &&
      !/^[0-9]{6}$/.test(pincode.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid PIN code",
      });
    }

    // 7. VALIDATE OPERATING HOURS
    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

    if (
      openingTime !== undefined &&
      !timeRegex.test(openingTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid opening time",
      });
    }

    if (
      closingTime !== undefined &&
      !timeRegex.test(closingTime)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid closing time",
      });
    }

    // 8. PREPARE DELIVERY LOCATIONS
    let parsedDeliveryLocations;

    if (deliveryLocations !== undefined) {
      try {
        parsedDeliveryLocations = Array.isArray(deliveryLocations)
          ? deliveryLocations
          : JSON.parse(deliveryLocations);
      } catch {
        parsedDeliveryLocations = String(deliveryLocations)
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }

      if (
        !Array.isArray(parsedDeliveryLocations) ||
        parsedDeliveryLocations.length === 0 ||
        parsedDeliveryLocations.some(
          (item) => typeof item !== "string" || !item.trim()
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Provide valid delivery locations",
        });
      }

      parsedDeliveryLocations = [
        ...new Set(
          parsedDeliveryLocations.map((item) => item.trim())
        ),
      ];
    }

    // 9. GET IMAGE FILES
    const kitchenFile = req.files?.kitchenImage?.[0];
    const licenceFile = req.files?.licenceImage?.[0];

    const files = [kitchenFile, licenceFile].filter(Boolean);

    // 10. VALIDATE IMAGES
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    for (const file of files) {
      if (!allowedTypes.includes(file.mimetype)) {
        return res.status(400).json({
          success: false,
          message: "Only JPG, PNG and WEBP images are allowed",
        });
      }

      if (file.size > 2 * 1024 * 1024) {
        return res.status(400).json({
          success: false,
          message: "Each image must be smaller than 2 MB",
        });
      }

      if (!file.buffer) {
        return res.status(400).json({
          success: false,
          message: "Image buffer is missing",
        });
      }
    }

    // 11. UPLOAD KITCHEN IMAGE
    if (kitchenFile) {
      uploadedKitchen = await uploadToCloudinary(
        kitchenFile.buffer,
        "tiffinbox/shops/kitchens"
      );
    }

    // 12. UPLOAD LICENCE IMAGE
    if (licenceFile) {
      uploadedLicence = await uploadToCloudinary(
        licenceFile.buffer,
        "tiffinbox/shops/licences"
      );
    }

    // 13. SAVE OLD IMAGE IDS
    const oldImageIds = [];

    // 14. UPDATE KITCHEN IMAGE
    if (uploadedKitchen) {
      if (shop.kitchenImage?.publicId) {
        oldImageIds.push(shop.kitchenImage.publicId);
      }

      shop.kitchenImage = {
        url: uploadedKitchen.url,
        publicId: uploadedKitchen.publicId,
      };
    }

    // 15. UPDATE LICENCE IMAGE
    if (uploadedLicence) {
      if (shop.licenceImage?.publicId) {
        oldImageIds.push(shop.licenceImage.publicId);
      }

      shop.licenceImage = {
        url: uploadedLicence.url,
        publicId: uploadedLicence.publicId,
      };
    }

    // 16. UPDATE TEXT FIELDS
    const textFields = [
      "shopName",
      "ownerName",
      "shopType",
      "description",
      "phone",
      "email",
      "address",
      "city",
      "state",
      "pincode",
      "openingTime",
      "closingTime",
    ];

    textFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        const value = req.body[field];

        shop[field] =
          typeof value === "string"
            ? value.trim()
            : value;
      }
    });

    // Normalize email
    if (email !== undefined) {
      shop.email = email.toLowerCase().trim();
    }

    // 17. UPDATE DELIVERY LOCATIONS
    if (parsedDeliveryLocations !== undefined) {
      shop.deliveryLocations = parsedDeliveryLocations;
    }

    // 18. SAVE SHOP
    // Do not modify approvalStatus or verificationStatus.
    await shop.save();

    // 19. DELETE OLD IMAGES AFTER DATABASE SAVE
    await Promise.all(
      oldImageIds.map(async (publicId) => {
        try {
          await deleteCloudinaryImage(publicId);
        } catch (error) {
          console.error(
            "Old image cleanup failed:",
            error.message
          );
        }
      })
    );

    // 20. SUCCESS RESPONSE
    return res.status(200).json({
      success: true,
      message: "Shop profile updated successfully",
      shop,
    });

  } catch (error) {
    console.error("Update My Shop Profile Error:", error);

    // CLEANUP NEWLY UPLOADED IMAGES IF SAVE FAILS
    const newImages = [
      uploadedKitchen?.publicId,
      uploadedLicence?.publicId,
    ];

    await Promise.all(
      newImages.filter(Boolean).map(async (publicId) => {
        try {
          await deleteCloudinaryImage(publicId);
        } catch (cleanupError) {
          console.error(
            "New image cleanup failed:",
            cleanupError.message
          );
        }
      })
    );

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Shop validation failed",
        errors: Object.values(error.errors).map(
          (item) => item.message
        ),
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update shop profile",
      error: error.message,
    });
  }
};






// ----- category  ----


export const createCategory = async (req, res) => {
  try {
    const { name, description, displayOrder } = req.body;

    // Validate category name
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // Check duplicate category in the same shop
    const existingCategory = await Category.findOne({
      shopId: req.shop._id,
      name: name.trim(),
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "This category already exists in your shop",
      });
    }

    const category = await Category.create({
      shopId: req.shop._id,
      name: name.trim(),
      description: description || "",
      displayOrder: Number(displayOrder) || 0,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    // Handle MongoDB unique index duplicate error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This category already exists in your shop",
      });
    }

    console.error("Create Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create category",
    });
  }
};

//  get all categories

export const getAllCategories = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { isActive } = req.query;

    const filter = {
      shopId: shopId,
    };

    // Optional active/inactive filter
    if (isActive !== undefined) {
      if (!["true", "false"].includes(isActive)) {
        return res.status(400).json({
          success: false,
          message: "isActive must be true or false",
        });
      }

      filter.isActive = isActive === "true";
    }

    const categories = await Category.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    console.error("Get All Categories Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
    });
  }
};

// Get Single Category API

export const getSingleCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found in this shop",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category fetched successfully",
      category,
    });
  } catch (error) {
    console.error("Get Single Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch category",
    });
  }
};


// update category 

export const updateCategory = async (req, res) => {
  try {
    const { shopId, categoryId } = req.params;
    const { name, description, displayOrder, isActive } = req.body;

    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found in this shop",
      });
    }

    // Validate category name
    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category name cannot be empty",
        });
      }

      const existingCategory = await Category.findOne({
        shopId: req.shop._id,
        name: name.trim(),
        _id: { $ne: categoryId },
      });

      if (existingCategory) {
        return res.status(409).json({
          success: false,
          message: "Another category with this name already exists",
        });
      }

      category.name = name.trim();
    }

    if (description !== undefined) {
      category.description = description;
    }

    if (displayOrder !== undefined) {
      const order = Number(displayOrder);

      if (!Number.isFinite(order) || order < 0) {
        return res.status(400).json({
          success: false,
          message: "Display order must be a valid non-negative number",
        });
      }

      category.displayOrder = order;
    }

    if (isActive !== undefined) {
      if (typeof isActive !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "isActive must be true or false",
        });
      }

      category.isActive = isActive;
    }

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    console.error("Update Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update category",
    });
  }
};


// deleteCategory


export const deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found in this shop",
      });
    }

    await Category.findByIdAndDelete(category._id);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete Category Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete category",
    });
  }
};

// Create Food Item Controller


export const createFoodItem = async (req, res) => {
  let uploadedImagePublicId = null;

  try {
    const { shopId } = req.params;

    const {
      categoryId,
      name,
      description,
      foodType,
      price,
      discountedPrice,
      preparationTime,
    } = req.body;

    // Validate required fields
    if (
      !categoryId ||
      !name?.trim() ||
      !foodType ||
      price === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Category, name, food type and price are required",
      });
    }

    // Validate food type
    if (!["veg", "non-veg", "egg"].includes(foodType)) {
      return res.status(400).json({
        success: false,
        message: "Food type must be veg, non-veg or egg",
      });
    }

    // Validate price
    const itemPrice = Number(price);

    if (!Number.isFinite(itemPrice) || itemPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid price",
      });
    }

    // Validate discounted price
    let salePrice = null;

    if (discountedPrice !== undefined && discountedPrice !== "") {
      salePrice = Number(discountedPrice);

      if (
        !Number.isFinite(salePrice) ||
        salePrice < 0 ||
        salePrice >= itemPrice
      ) {
        return res.status(400).json({
          success: false,
          message: "Discounted price must be less than regular price",
        });
      }
    }

    // Validate preparation time
    const prepTime =
      preparationTime === undefined || preparationTime === ""
        ? 30
        : Number(preparationTime);

    if (!Number.isInteger(prepTime) || prepTime < 1) {
      return res.status(400).json({
        success: false,
        message: "Preparation time must be a positive whole number",
      });
    }

    // Check category belongs to this shop
    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
      isActive: true,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Active category not found in this shop",
      });
    }

    // Food image is required
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Food image is required",
      });
    }

    // Upload image to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "tiffinbox/food-items",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(req.file.buffer);
    });

    uploadedImagePublicId = uploadResult.public_id;

    // Save food item
    const foodItem = await FoodItem.create({
      shopId: req.shop._id,
      categoryId,
      name: name.trim(),
      description: description || "",
      image: {
        url: uploadResult.secure_url,
        publicId: uploadResult.public_id,
      },
      foodType,
      price: itemPrice,
      discountedPrice: salePrice,
      preparationTime: prepTime,
    });

    return res.status(201).json({
      success: true,
      message: "Food item created successfully",
      foodItem,
    });
  } catch (error) {
    // Delete uploaded image if database operation fails
    if (uploadedImagePublicId) {
      try {
        await cloudinary.uploader.destroy(uploadedImagePublicId);
      } catch (cleanupError) {
        console.error("Cloudinary Cleanup Error:", cleanupError);
      }
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Food item already exists",
      });
    }

    console.error("Create Food Item Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create food item",
    });
  }
};
