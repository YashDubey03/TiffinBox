
import mongoose from "mongoose";

const subscriptionMealSchema = new mongoose.Schema(
  {
    subscriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subscription",
      required: true,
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

    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },

    mealType: {
      type: String,
      enum: ["Lunch", "Dinner"],
      required: true,
    },

    // Customer controls this.
    customerChoice: {
      type: String,
      enum: ["scheduled", "skipped"],
      default: "scheduled",
    },

    // Shop owner controls this.
    deliveryStatus: {
      type: String,
      enum: [
        "pending",
        "delivered",
        "failed",
        "not_required",
      ],
      default: "pending",
    },

    // Tracks whether this particular skip has
    // consumed a relaxation slot.
    relaxationSlotUsed: {
      type: Boolean,
      default: false,
    },

    selectedAt: {
      type: Date,
      default: Date.now,
    },

    deliveredAt: {
      type: Date,
      default: null,
    },

    failureReason: {
      type: String,
      default: null,
    },

    ownerNote: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// One meal record per subscription, date and meal type.
subscriptionMealSchema.index(
  {
    subscriptionId: 1,
    date: 1,
    mealType: 1,
  },
  {
    unique: true,
  }
);

// Efficient shop daily delivery queries.
subscriptionMealSchema.index({
  shopId: 1,
  date: 1,
  customerChoice: 1,
  deliveryStatus: 1,
});

const SubscriptionMeal = mongoose.model(
  "SubscriptionMeal",
  subscriptionMealSchema
);

export default SubscriptionMeal;


