
import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    foodItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FoodItem",
      default: null,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    // ==================================
    // 1. ORDER IDENTIFICATION
    // ==================================

    orderNumber: {
      type: String,
      unique: true,
      required: true,
    },

    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ==================================
    // 2. CUSTOMER DETAILS
    // ==================================

    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    customerPhone: {
      type: String,
      required: true,
    },

    // ==================================
    // 3. ORDER ITEMS
    // ==================================

    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: "Order must contain at least one item.",
      },
    },

    // ==================================
    // 4. AMOUNT DETAILS
    // ==================================

    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },

    deliveryCharge: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    // ==================================
    // 5. PAYMENT DETAILS
    // ==================================

    paymentMethod: {
      type: String,
      enum: ["Online", "COD"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },

    // ==================================
    // 6. DELIVERY DETAILS
    // ==================================

    deliveryAddress: {
      type: String,
      required: true,
    },

    // ==================================
    // 7. ORDER STATUS
    // ==================================

    status: {
      type: String,
      enum: [
        "Pending",
        "Preparing",
        "Ready",
        "Completed",
        "Rejected",
      ],
      default: "Pending",
      index: true,
    },

    rejectionReason: {
      type: String,
      default: "",
    },

    // ==================================
    // 8. ORDER TYPE
    // ==================================

    orderType: {
      type: String,
      enum: ["One-time", "Subscription"],
      default: "One-time",
    },
  },
  {
    timestamps: true,
  }
);

// ==================================
// INDEXES
// ==================================

orderSchema.index({ shopId: 1, createdAt: -1 });
orderSchema.index({ shopId: 1, status: 1 });

const Order = mongoose.model("Order", orderSchema);

export default Order;
