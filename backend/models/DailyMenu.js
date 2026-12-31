
import mongoose from "mongoose";

const dailyMenuSchema = new mongoose.Schema(
  {
    // Shop reference
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
      index: true,
    },

    // Menu date stored as YYYY-MM-DD
    // String avoids timezone-related date shifting.
    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },

    menuName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    // Manually entered dishes
    dishes: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
          maxlength: 100,
        },
      },
    ],

    // Complete tiffin price
    price: {
      type: Number,
      required: true,
      min: 1,
    },

    // Optional image URL
    image: {
      url: {
        type: String,
        default: "",
        trim: true,
      },
      publicId: {
        type: String,
        default: "",
      },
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

// Only one menu per shop per date
dailyMenuSchema.index(
  { shopId: 1, date: 1 },
  { unique: true }
);

const DailyMenu = mongoose.model(
  "DailyMenu",
  dailyMenuSchema
);

export default DailyMenu;