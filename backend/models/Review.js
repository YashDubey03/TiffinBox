
import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    // Customer who submitted the review
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Shop being reviewed
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },

    // Related order
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },

    // Optional food item reference
    foodItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FoodItem",
      default: null,
    },

    // Customer rating
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    // Customer feedback
    comment: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 1000,
    },

    // Helpful votes
    helpfulCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Customers who marked this review helpful
    helpfulBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Shop owner's reply
    reply: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    // Reply timestamp
    repliedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// One review per customer per order
reviewSchema.index(
  { customerId: 1, orderId: 1 },
  { unique: true }
);

// Faster shop review queries
reviewSchema.index({ shopId: 1, createdAt: -1 });

// Rating filtering
reviewSchema.index({ shopId: 1, rating: 1 });

const Review = mongoose.model("Review", reviewSchema);

export default Review;