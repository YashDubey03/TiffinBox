
import mongoose from "mongoose";
import Admin from "../../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Shop from "../../models/Shop.js"


// Generate Admin JWT
const generateAdminToken = (adminId, rememberMe = false) => {
  return jwt.sign(
    {
      id: adminId,
      type: "admin",
    },
    process.env.JWT_SECRET,
    {
      expiresIn: rememberMe ? "7d" : "1d",
    }
  );
};

// Send Admin Cookie
const sendAdminToken = (admin, statusCode, res, rememberMe = false) => {
  const token = generateAdminToken(admin._id, rememberMe);

  res.cookie("adminToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: rememberMe ? 7 * 24 * 60 * 60 * 1000 : undefined,
  });

  return res.status(statusCode).json({
    success: true,
    message: "Admin login successful",
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
};

// Admin Login
export const loginAdmin = async (req, res) => {
  try {
    const { email, password, rememberMe = false } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials",
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your admin account is inactive",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials",
      });
    }

    return sendAdminToken(admin, 200, res, rememberMe === true);

  } catch (error) {
    console.error("Admin Login Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Admin login failed",
    });
  }
};

// Get Logged-in Admin Profile
export const getAdminMe = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin._id).select(
      "name email role isActive createdAt"
    );

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    return res.status(200).json({
      success: true,
      admin,
    });

  } catch (error) {
    console.error("Get Admin Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch admin profile",
    });
  }
};

// Admin Logout
export const logoutAdmin = async (req, res) => {
  try {
    res.clearCookie("adminToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({
      success: true,
      message: "Admin logged out successfully",
    });

  } catch (error) {
    console.error("Admin Logout Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Admin logout failed",
    });
  }
};



// update shop status  like create status pennding verify complete etc 


export const updateShopStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      verificationStatus,
      approvalStatus,
      adminRemarks,
      rejectionReason,
    } = req.body;

    const shop = await Shop.findById(id);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    const validVerificationStatuses = [
      "pending",
      "under_review",
      "verified",
      "changes_required",
      "rejected",
    ];

    const validApprovalStatuses = [
      "pending",
      "approved",
      "rejected",
      "changes_requested",
      "suspended",
    ];

    // Validate verification status
    if (
      verificationStatus &&
      !validVerificationStatuses.includes(verificationStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid verification status",
      });
    }

    // Validate approval status
    if (
      approvalStatus &&
      !validApprovalStatuses.includes(approvalStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid approval status",
      });
    }

    // Rejection reason is compulsory
    if (
      approvalStatus === "rejected" &&
      !rejectionReason?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a rejection reason",
      });
    }

    // Verify documents before approval
    if (
      approvalStatus === "approved" &&
      shop.verificationStatus !== "verified" &&
      verificationStatus !== "verified"
    ) {
      return res.status(400).json({
        success: false,
        message: "Verify the shop documents before approval",
      });
    }

    // Update verification status
    if (verificationStatus) {
      shop.verificationStatus = verificationStatus;
    }

    // Update approval status
    if (approvalStatus) {
      shop.approvalStatus = approvalStatus;
    }

    // Save rejection reason
    if (approvalStatus === "rejected") {
      shop.rejectionReason = rejectionReason.trim();
    } else if (
      approvalStatus === "approved" ||
      approvalStatus === "pending"
    ) {
      shop.rejectionReason = "";
    }

    // Admin remarks
    if (adminRemarks !== undefined) {
      shop.adminRemarks = adminRemarks;
    }

    // Review details
    shop.reviewedBy = req.admin._id;
    shop.reviewedAt = new Date();

    await shop.save();

    return res.status(200).json({
      success: true,
      message:
        approvalStatus === "approved"
          ? "Shop approved successfully"
          : approvalStatus === "rejected"
          ? "Shop rejected successfully"
          : "Shop status updated successfully",

      shop,
    });

  } catch (error) {
    console.error("Update Shop Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update shop status",
    });
  }
};


//  GET ALL KITCHEN OWNERS


export const getAllKitchenOwners = async (req, res) => {
  try {
    // Pagination
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    // Search
    const search = req.query.search?.trim();

    // Only show kitchens that have completed the approval process.
    // Pending applications are handled by the separate approvals page.
    const filter = {
      approvalStatus: { $in: ["approved", "suspended"] },
    };

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escapedSearch, "i");

      filter.$or = [
        { shopName: regex },
        { ownerName: regex },
        { email: regex },
        { phone: regex },
        { city: regex },
      ];
    }

    // Fetch kitchens
    const [shops, totalShops] = await Promise.all([
      Shop.find(filter)
        .populate("ownerId", "name email phone")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Shop.countDocuments(filter),
    ]);

    // Format response
    const owners = shops.map((shop) => ({
      shopId: shop._id,

      ownerId: shop.ownerId?._id || null,
      ownerName: shop.ownerName,
      ownerEmail: shop.personalInformation?.email || shop.email,
      ownerPhone: shop.personalInformation?.phone || shop.phone,

      accountName: shop.ownerId?.name || shop.ownerName,

      shopName: shop.shopName,
      shopType: shop.shopType,

      description: shop.description,

      email: shop.email,
      phone: shop.phone,

      address: shop.address,
      city: shop.city,
      state: shop.state,
      pincode: shop.pincode,

      kitchenImage: shop.kitchenImage?.url || "",

      verificationStatus: shop.verificationStatus,
      approvalStatus: shop.approvalStatus,

      // Frontend status
      status:
        shop.approvalStatus === "approved"
          ? "Active"
          : shop.approvalStatus === "suspended"
          ? "Blocked"
          : shop.approvalStatus,

      joined: shop.createdAt,
    }));

    return res.status(200).json({
      success: true,
      message: "Kitchen owners fetched successfully",

      totalShops,
      currentPage: page,
      totalPages: Math.ceil(totalShops / limit),
      limit,

      owners,
    });
  } catch (error) {
    console.error("GET ALL KITCHEN OWNERS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch kitchen owners",
      error: error.message,
    });
  }
};



// to get all pending requests 

export const getPendingShopApprovals = async (req, res) => {
  try {
    const shops = await Shop.find({
      approvalStatus: "pending",
    })
      .populate("ownerId", "name email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: shops.length,
      shops,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch pending shop approvals",
    });
  }
};

// get shop details 
export const getShopDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid shop ID",
      });
    }

    const shop = await Shop.findById(id)
      .populate("ownerId", "name email phone");

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    return res.status(200).json({
      success: true,
      shop,
    });
  } catch (error) {
    console.error("Get Shop Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch shop details",
    });
  }
};
