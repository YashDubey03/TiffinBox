import mongoose from "mongoose";

// ==========================================
// DISH SUB-SCHEMA
// ==========================================

const dishSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

// ==========================================
// DAILY MENU SCHEMA
// ==========================================

const dailyMenuSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },

    date: {
      type: String,
      required: true,
      trim: true,
      match: [
        /^\d{4}-\d{2}-\d{2}$/,
        "Please provide date in YYYY-MM-DD format",
      ],
    },

    // Separate Lunch and Dinner menus
    mealType: {
      type: String,
      enum: ["lunch", "dinner"],
      required: true,
      lowercase: true,
      trim: true,
    },

    menuName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },

    dishes: {
      type: [dishSchema],
      required: true,
      validate: {
        validator: function (dishes) {
          return Array.isArray(dishes) && dishes.length > 0;
        },
        message: "At least one dish is required",
      },
    },

    price: {
      type: Number,
      required: true,
      min: [1, "Price must be at least 1"],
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

// ==========================================
// UNIQUE INDEX
// One Lunch + One Dinner per shop per date
// ==========================================

dailyMenuSchema.index(
  { shopId: 1, date: 1, mealType: 1 },
  {
    unique: true,
    name: "unique_shop_date_mealType",
  }
);

// ==========================================
// MODEL
// ==========================================

const DailyMenu = mongoose.model("DailyMenu", dailyMenuSchema);

export default DailyMenu;