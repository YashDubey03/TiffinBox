
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    // SHOP REFERENCE
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    // CATEGORY NAME
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
      maxlength: 50,
    },

    // NORMALIZED NAME FOR DUPLICATE CHECK
    normalizedName: {
      type: String,
      required: true,
      select: false,
    },

    // DESCRIPTION
    description: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "",
    },

    // DISPLAY ORDER
    displayOrder: {
      type: Number,
      default: 0,
      min: 0,
    },

    // CATEGORY STATUS
    isActive: {
      type: Boolean,
      default: true,
    },

    // SOFT DELETE
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// GENERATE NORMALIZED NAME
categorySchema.pre("validate", function () {
  if (this.name) {
    this.normalizedName = this.name.trim().toLowerCase();
  }
});

// UNIQUE CATEGORY PER SHOP
categorySchema.index(
  { shopId: 1, normalizedName: 1 },
  { unique: true }
);

const Category =
  mongoose.models.Category ||
  mongoose.model("Category", categorySchema);

export default Category;