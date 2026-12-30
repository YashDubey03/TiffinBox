
import mongoose from "mongoose";

const shopSettingsSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      unique: true,
      index: true,
    },

    // ORDER PREFERENCES
    acceptingOrders: {
      type: Boolean,
      default: true,
    },

    codEnabled: {
      type: Boolean,
      default: true,
    },

    onlinePaymentEnabled: {
      type: Boolean,
      default: true,
    },

    autoAcceptOrders: {
      type: Boolean,
      default: false,
    },

    // NOTIFICATION PREFERENCES
    emailNotifications: {
      type: Boolean,
      default: true,
    },

    orderNotifications: {
      type: Boolean,
      default: true,
    },

    reviewNotifications: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const ShopSettings = mongoose.model(
  "ShopSettings",
  shopSettingsSchema
);

export default ShopSettings;
