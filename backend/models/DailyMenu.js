
import mongoose from "mongoose";

// ======================================================
// 1. DAILY MENU ITEM SCHEMA
// ======================================================

const dailyMenuItemSchema = new mongoose.Schema(
  {
    // Existing Food Management reference.
    // Null for custom daily dishes.
    foodItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FoodItem",
      default: null,
    },

    // Dish name snapshot.
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    // Dish description snapshot.
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },

    // Dish price snapshot.
    price: {
      type: Number,
      required: true,
      min: 1,
    },

    // Dish image snapshot.
    image: {
      url: {
        type: String,
        default: "",
      },

      publicId: {
        type: String,
        default: "",
      },
    },

    // Food category.
    foodType: {
      type: String,
      enum: ["veg", "non-veg", "egg"],
      default: "veg",
    },

    // Individual availability for selected date.
    available: {
      type: Boolean,
      default: true,
    },

    // Identifies where the dish came from.
    source: {
      type: String,
      enum: ["food-management", "custom"],
      default: "custom",
    },
  },
  {
    timestamps: true,
  }
);

// ======================================================
// 2. DAILY MENU SCHEMA
// ======================================================

const dailyMenuSchema = new mongoose.Schema(
  {
    // ==========================================
    // SHOP REFERENCE
    // ==========================================

    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    // ==========================================
    // MENU DATE
    // ==========================================

    date: {
      type: String,
      required: true,

      match: [
        /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
        "Please provide date in YYYY-MM-DD format",
      ],
    },

    // ==========================================
    // MENU ITEMS
    // ==========================================

    items: {
      type: [dailyMenuItemSchema],
      default: [],
    },

    // ==========================================
    // DAILY MENU STATUS
    // ==========================================

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// ======================================================
// 3. PREVENT DUPLICATE MENUS FOR SAME SHOP AND DATE
// ======================================================

dailyMenuSchema.index(
  {
    shopId: 1,
    date: 1,
  },
  {
    unique: true,
  }
);

// ======================================================
// 4. MONTHLY MENU QUERY INDEX
// ======================================================

dailyMenuSchema.index({
  shopId: 1,
  date: -1,
});

// ======================================================
// 5. EXPORT MODEL
// ======================================================

const DailyMenu = mongoose.model(
  "DailyMenu",
  dailyMenuSchema
);

export default DailyMenu;
