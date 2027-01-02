
import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    subscriptionId: {
      type: String,
      unique: true,
      index: true,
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
      index: true,
    },

    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MealPlan",
      default: null,
    },

    // Store plan details as a snapshot.
    // Changes to the original plan won't affect existing subscriptions.
    planSnapshot: {
      name: {
        type: String,
        required: true,
      },

      planType: {
        type: String,
        enum: ["Daily", "Weekly", "Monthly"],
        required: true,
      },

      frequency: {
        type: String,
        enum: ["Lunch", "Dinner", "Lunch + Dinner"],
        required: true,
      },

      totalMeals: {
        type: Number,
        required: true,
        min: 1,
      },

      price: {
        type: Number,
        required: true,
        min: 0,
      },

      relaxationDays: {
        type: Number,
        default: 0,
        min: 0,
      },

      totalRelaxationSlots: {
        type: Number,
        default: 0,
        min: 0,
      },
    },

    // Subscription dates
    startDate: {
      type: Date,
      required: true,
    },

    originalEndDate: {
      type: Date,
      required: true,
    },

    extendedEndDate: {
      type: Date,
      required: true,
    },

    // Meal credits
    totalMeals: {
      type: Number,
      required: true,
    },

    deliveredMeals: {
      type: Number,
      default: 0,
    },

    remainingMeals: {
      type: Number,
      required: true,
    },

    // Fixed relaxation allowance
    totalRelaxationSlots: {
      type: Number,
      default: 0,
    },

    usedRelaxationSlots: {
      type: Number,
      default: 0,
    },

    // Payment
    payment: {
      amount: {
        type: Number,
        required: true,
      },

      status: {
        type: String,
        enum: ["Pending", "Paid", "Failed", "Refunded"],
        default: "Pending",
      },

      method: {
        type: String,
        default: null,
      },

      transactionId: {
        type: String,
        default: null,
      },

      paidAt: {
        type: Date,
        default: null,
      },
    },

    status: {
      type: String,
      enum: [
        "Active",
        "Paused",
        "Expired",
        "Cancelled",
      ],
      default: "Active",
      index: true,
    },

    pausedAt: {
      type: Date,
      default: null,
    },

    cancelledAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

subscriptionSchema.index({
  shopId: 1,
  status: 1,
});

subscriptionSchema.index({
  customerId: 1,
  status: 1,
});

const Subscription = mongoose.model(
  "Subscription",
  subscriptionSchema
);

export default Subscription;
