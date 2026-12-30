
import mongoose from "mongoose";

const mealPlanSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: [true, "Plan name is required"],
      trim: true,
      maxlength: 60,
    },

    type: {
      type: String,
      enum: ["Daily", "Weekly", "Monthly", "Custom"],
      required: [true, "Plan type is required"],
    },

    duration: {
      type: Number,
      required: [true, "Plan duration is required"],
      min: [1, "Duration must be at least 1 day"],
    },

    price: {
      type: Number,
      required: [true, "Plan price is required"],
      min: [1, "Price must be greater than 0"],
    },

    meals: {
      type: Number,
      required: [true, "Meals per day is required"],
      min: [1, "At least 1 meal is required"],
      max: [4, "Maximum 4 meals per day allowed"],
      default: 1,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 250,
      default: "",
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

// Index for retrieving plans belonging to a particular shop
mealPlanSchema.index({ shopId: 1, createdAt: -1 });

const MealPlan = mongoose.model("MealPlan", mealPlanSchema);

export default MealPlan;