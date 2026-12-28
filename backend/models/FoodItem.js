
import mongoose from "mongoose";

const foodItemSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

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

    foodType: {
      type: String,
      enum: ["veg", "non-veg", "egg"],
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    discountedPrice: {
      type: Number,
      default: null,
      min: 0,
      validate: {
        validator: function (value) {
          return value === null || value < this.price;
        },
        message: "Discounted price must be less than original price",
      },
    },

    preparationTime: {
      type: Number,
      default: 30,
      min: 1,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isActive: {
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

// Virtual: Discount status
foodItemSchema.virtual("hasDiscount").get(function () {
  return (
    this.discountedPrice !== null &&
    this.discountedPrice < this.price
  );
});

const FoodItem = mongoose.model("FoodItem", foodItemSchema);

export default FoodItem;
