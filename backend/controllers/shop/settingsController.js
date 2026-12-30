
import Shop from "../../models/Shop.js";
import ShopSettings from "../../models/ShopSettings.js";

// Fields belonging to the existing Shop model
const profileFields = [
  "shopName",
  "ownerName",
  "email",
  "phone",
  "address",
  "city",
  "description",
  "openingTime",
  "closingTime",
];

// Fields belonging to ShopSettings model
const preferenceFields = [
  "acceptingOrders",
  "codEnabled",
  "onlinePaymentEnabled",
  "autoAcceptOrders",
  "emailNotifications",
  "orderNotifications",
  "reviewNotifications",
];

// GET SHOP SETTINGS
export const getShopSettings = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const shop = await Shop.findById(shopId);

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    let preferences = await ShopSettings.findOne({ shopId });

    if (!preferences) {
      preferences = await ShopSettings.create({ shopId });
    }

    return res.status(200).json({
      success: true,
      message: "Settings fetched successfully",

      settings: {
        shopName: shop.shopName,
        ownerName: shop.ownerName,
        email: shop.email,
        phone: shop.phone,
        address: shop.address,
        city: shop.city,
        description: shop.description,
        openingTime: shop.openingTime,
        closingTime: shop.closingTime,

        acceptingOrders: preferences.acceptingOrders,
        codEnabled: preferences.codEnabled,
        onlinePaymentEnabled: preferences.onlinePaymentEnabled,
        autoAcceptOrders: preferences.autoAcceptOrders,

        emailNotifications: preferences.emailNotifications,
        orderNotifications: preferences.orderNotifications,
        reviewNotifications: preferences.reviewNotifications,
      },
    });
  } catch (error) {
    console.error("Get Shop Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch settings",
      error: error.message,
    });
  }
};

// UPDATE SHOP SETTINGS
export const updateShopSettings = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const profileUpdates = {};
    const preferenceUpdates = {};

    // Collect profile fields
    profileFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        profileUpdates[field] = req.body[field];
      }
    });

    // Collect preference fields
    preferenceFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        preferenceUpdates[field] = req.body[field];
      }
    });

    // Validate boolean preferences
    for (const [field, value] of Object.entries(preferenceUpdates)) {
      if (typeof value !== "boolean") {
        return res.status(400).json({
          success: false,
          message: `${field} must be a boolean`,
        });
      }
    }

    // Update existing Shop document
    const shop = await Shop.findByIdAndUpdate(
      shopId,
      { $set: profileUpdates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!shop) {
      return res.status(404).json({
        success: false,
        message: "Shop not found",
      });
    }

    // Update ShopSettings document
    const preferences = await ShopSettings.findOneAndUpdate(
      { shopId },
      {
        $set: preferenceUpdates,
        $setOnInsert: { shopId },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Settings updated successfully",

      settings: {
        shopName: shop.shopName,
        ownerName: shop.ownerName,
        email: shop.email,
        phone: shop.phone,
        address: shop.address,
        city: shop.city,
        description: shop.description,
        openingTime: shop.openingTime,
        closingTime: shop.closingTime,

        acceptingOrders: preferences.acceptingOrders,
        codEnabled: preferences.codEnabled,
        onlinePaymentEnabled: preferences.onlinePaymentEnabled,
        autoAcceptOrders: preferences.autoAcceptOrders,

        emailNotifications: preferences.emailNotifications,
        orderNotifications: preferences.orderNotifications,
        reviewNotifications: preferences.reviewNotifications,
      },
    });
  } catch (error) {
    console.error("Update Shop Settings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update settings",
      error: error.message,
    });
  }
};
