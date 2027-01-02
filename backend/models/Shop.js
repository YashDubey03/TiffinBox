
// import mongoose from "mongoose";

// const shopSchema = new mongoose.Schema(
//   {
//     // ==========================================
//     // 1. SHOP OWNER REFERENCE
//     // ==========================================

//     ownerId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//       index: true,
//     },

//     // ==========================================
//     // 2. BASIC KITCHEN DETAILS
//     // ==========================================

//     shopName: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     ownerName: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     shopType: {
//       type: String,
//       enum: ["cloud-kitchen", "home-kitchen"],
//       required: true,
//       trim: true,
//     },

//     description: {
//       type: String,
//       required: true,
//       trim: true,
//       maxlength: 500,
//     },

//     // ==========================================
//     // 3. PERSONAL INFORMATION
//     // ==========================================

//     personalInformation: {
//       phone: {
//         type: String,
//         required: true,
//         trim: true,
//       },

//       email: {
//         type: String,
//         required: true,
//         lowercase: true,
//         trim: true,
//       },

//       dateOfBirth: {
//         type: Date,
//         required: true,
//       },

//       gender: {
//         type: String,
//         enum: [
//           "male",
//           "female",
//           "other",
//           "prefer-not-to-say",
//         ],
//         required: true,
//       },
//     },

//     // ==========================================
//     // 4. RESIDENTIAL ADDRESS
//     // ==========================================

//     residentialAddress: {
//       addressLine1: {
//         type: String,
//         required: true,
//         trim: true,
//       },

//       addressLine2: {
//         type: String,
//         default: "",
//         trim: true,
//       },

//       city: {
//         type: String,
//         required: true,
//         trim: true,
//       },

//       state: {
//         type: String,
//         required: true,
//         trim: true,
//       },

//       pincode: {
//         type: String,
//         required: true,
//         trim: true,
//       },

//       country: {
//         type: String,
//         required: true,
//         default: "India",
//         trim: true,
//       },
//     },

//     // ==========================================
//     // 5. BUSINESS CONTACT DETAILS
//     // ==========================================

//     phone: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     email: {
//       type: String,
//       required: true,
//       lowercase: true,
//       trim: true,
//     },

//     // ==========================================
//     // 6. KITCHEN ADDRESS
//     // ==========================================

//     address: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     city: {
//       type: String,
//       required: true,
//       trim: true,
//       index: true,
//     },

//     state: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     pincode: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     country: {
//       type: String,
//       required: true,
//       default: "India",
//       trim: true,
//     },

//     deliveryLocations: {
//       type: [String],
//       default: [],
//     },

//     // ==========================================
//     // 7. OPERATING HOURS
//     // ==========================================

//     openingTime: {
//       type: String,
//       required: true,
//     },

//     closingTime: {
//       type: String,
//       required: true,
//     },

//     // ==========================================
//     // 8. FOOD SAFETY LICENCE IMAGE
//     // ==========================================

//     licenceImage: {
//       url: {
//         type: String,
//         required: true,
//       },

//       publicId: {
//         type: String,
//         required: true,
//       },
//     },

//     // ==========================================
//     // 9. KITCHEN COVER IMAGE
//     // ==========================================

//     kitchenImage: {
//       url: {
//         type: String,
//         required: true,
//       },

//       publicId: {
//         type: String,
//         required: true,
//       },
//     },

//     // ==========================================
//     // 10. ADDRESS VERIFICATION
//     // ==========================================

//     addressProofType: {
//       type: String,
//       enum: [
//         "aadhaar-card",
//         "voter-id",
//         "driving-licence",
//         "passport",
//       ],
//       required: true,
//     },

//     addressProofImage: {
//       url: {
//         type: String,
//         required: true,
//       },

//       publicId: {
//         type: String,
//         required: true,
//       },
//     },

//     // ==========================================
//     // 11. DOCUMENT VERIFICATION STATUS
//     // ==========================================

//     verificationStatus: {
//       type: String,
//       enum: [
//         "pending",
//         "under_review",
//         "verified",
//         "changes_required",
//         "rejected",
//       ],
//       default: "pending",
//       index: true,
//     },

//     // ==========================================
//     // 12. ADMIN APPROVAL STATUS
//     // ==========================================

//     approvalStatus: {
//       type: String,
//       enum: [
//         "pending",
//         "approved",
//         "rejected",
//         "changes_requested",
//         "suspended",
//       ],
//       default: "pending",
//       index: true,
//     },

//     // ==========================================
//     // 13. ADMIN REVIEW DETAILS
//     // ==========================================

//     rejectionReason: {
//       type: String,
//       default: "",
//       trim: true,
//     },

//     adminRemarks: {
//       type: String,
//       default: "",
//       trim: true,
//     },

//     reviewedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Admin",
//       default: null,
//     },

//     reviewedAt: {
//       type: Date,
//       default: null,
//     },
//   },
//   {
//     timestamps: true,
//   },


//   // ==========================================
// // CUSTOMER DISCOVERY SETTINGS
// // ==========================================

// cuisine: {
//   type: [String],
//   default: [],
// },

// isVeg: {
//   type: Boolean,
//   default: false,
// },

// isFeatured: {
//   type: Boolean,
//   default: false,
//   index: true,
// },

// featuredBadge: {
//   type: String,
//   default: "",
//   trim: true,
// },

// estimatedDeliveryTime: {
//   type: Number,
//   default: 35,
//   min: 1,
// },
// );




// // ==========================================
// // 14. INDEXES
// // ==========================================

// // Efficiently find shops belonging to an owner
// shopSchema.index({ ownerId: 1, createdAt: -1 });

// // Efficiently fetch approved shops for customers
// shopSchema.index({
//   verificationStatus: 1,
//   approvalStatus: 1,
//   city: 1,
// });

// // ==========================================
// // 15. CREATE MODEL
// // ==========================================

// const Shop = mongoose.model("Shop", shopSchema);

// export default Shop;



import mongoose from "mongoose";

const shopSchema = new mongoose.Schema(
  {
    // 1. SHOP OWNER REFERENCE
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // 2. BASIC KITCHEN DETAILS
    shopName: {
      type: String,
      required: true,
      trim: true,
    },

    ownerName: {
      type: String,
      required: true,
      trim: true,
    },

    shopType: {
      type: String,
      enum: ["cloud-kitchen", "home-kitchen"],
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    // 3. PERSONAL INFORMATION
    personalInformation: {
      phone: {
        type: String,
        required: true,
        trim: true,
      },
      email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
      },
      dateOfBirth: {
        type: Date,
        required: true,
      },
      gender: {
        type: String,
        enum: ["male", "female", "other", "prefer-not-to-say"],
        required: true,
      },
    },

    // 4. RESIDENTIAL ADDRESS
    residentialAddress: {
      addressLine1: {
        type: String,
        required: true,
        trim: true,
      },
      addressLine2: {
        type: String,
        default: "",
        trim: true,
      },
      city: {
        type: String,
        required: true,
        trim: true,
      },
      state: {
        type: String,
        required: true,
        trim: true,
      },
      pincode: {
        type: String,
        required: true,
        trim: true,
      },
      country: {
        type: String,
        required: true,
        default: "India",
        trim: true,
      },
    },

    // 5. BUSINESS CONTACT DETAILS
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    // 6. KITCHEN ADDRESS
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    pincode: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      default: "India",
      trim: true,
    },
    deliveryLocations: {
      type: [String],
      default: [],
    },

    // 7. OPERATING HOURS
    openingTime: {
      type: String,
      required: true,
    },
    closingTime: {
      type: String,
      required: true,
    },

    // 8. FOOD SAFETY LICENCE IMAGE
    licenceImage: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },

    // 9. KITCHEN COVER IMAGE
    kitchenImage: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },

    // 10. ADDRESS VERIFICATION
    addressProofType: {
      type: String,
      enum: [
        "aadhaar-card",
        "voter-id",
        "driving-licence",
        "passport",
      ],
      required: true,
    },
    addressProofImage: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },

    // 11. DOCUMENT VERIFICATION STATUS
    verificationStatus: {
      type: String,
      enum: [
        "pending",
        "under_review",
        "verified",
        "changes_required",
        "rejected",
      ],
      default: "pending",
      index: true,
    },

    // 12. ADMIN APPROVAL STATUS
    approvalStatus: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
        "changes_requested",
        "suspended",
      ],
      default: "pending",
      index: true,
    },

    // 13. ADMIN REVIEW DETAILS
    rejectionReason: {
      type: String,
      default: "",
      trim: true,
    },
    adminRemarks: {
      type: String,
      default: "",
      trim: true,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },

    // 14. CUSTOMER DISCOVERY SETTINGS
    cuisine: {
      type: [String],
      default: [],
    },
    isVeg: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    featuredBadge: {
      type: String,
      default: "",
      trim: true,
    },
    estimatedDeliveryTime: {
      type: Number,
      default: 35,
      min: 1,
    },
  },
  {
    timestamps: true,
  }
);

// 15. INDEXES
shopSchema.index({ ownerId: 1, createdAt: -1 });

shopSchema.index({
  verificationStatus: 1,
  approvalStatus: 1,
  city: 1,
});

// 16. CREATE MODEL
const Shop = mongoose.model("Shop", shopSchema);

export default Shop;
