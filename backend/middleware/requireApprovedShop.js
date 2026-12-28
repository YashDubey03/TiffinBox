import mongoose from "mongoose";
import Shop from "../models/Shop.js";

const requireApprovedShop = async (req, res, next) => {
  try {
    const { shopId } = req.params;

    if (!shopId || !mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Valid Shop ID is required",
      });
    }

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

    if (shop.approvalStatus !== "approved") {
      return res.status(403).json({
        success: false,
        message: "Your shop is not approved yet",
        approvalStatus: shop.approvalStatus,
      });
    }

    req.shop = shop;

    next();
  } catch (error) {
    console.error("Shop Approval Middleware Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to verify shop approval",
    });
  }
};

export default requireApprovedShop;