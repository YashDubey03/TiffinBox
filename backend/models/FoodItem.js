
import mongoose from "mongoose";

const foodItemSchema = new mongoose.Schema(
  {
    // Shop reference
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    // Category reference
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    // Food details
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: 500,
    },

    // Cloudinary image
    image: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },

    // Only Veg and Non-Veg
    foodType: {
      type: String,
      enum: ["veg", "non-veg"],
      required: true,
    },

    // Food price
    price: {
      type: Number,
      required: true,
      min: 1,
    },

    // Food availability
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
foodItemSchema.index({ shopId: 1, categoryId: 1 });
foodItemSchema.index({ shopId: 1, name: 1 });

// Model
const FoodItem = mongoose.model("FoodItem", foodItemSchema);

export default FoodItem;
