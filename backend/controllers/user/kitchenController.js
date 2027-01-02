
import mongoose from "mongoose";
import Shop from "../../models/Shop.js";
import ShopSettings from "../../models/ShopSettings.js";
import FoodItem from "../../models/FoodItem.js";
import Category from "../../models/Category.js";

// ======================================================
// HELPER: CHECK WHETHER KITCHEN IS CURRENTLY OPEN
// ======================================================

const isKitchenOpen = (openingTime, closingTime) => {
  if (!openingTime || !closingTime) return false;

  // Use India local time
  const indiaTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());

  const [currentHour, currentMinute] = indiaTime.split(":").map(Number);

  const [openHour, openMinute] = openingTime.split(":").map(Number);
  const [closeHour, closeMinute] = closingTime.split(":").map(Number);

  if (
    [currentHour, currentMinute, openHour, openMinute, closeHour, closeMinute]
      .some(Number.isNaN)
  ) {
    return false;
  }

  const current = currentHour * 60 + currentMinute;
  const opening = openHour * 60 + openMinute;
  const closing = closeHour * 60 + closeMinute;

  // Normal operating hours, e.g. 09:00 to 22:00
  if (opening < closing) {
    return current >= opening && current < closing;
  }

  // Overnight operating hours, e.g. 18:00 to 02:00
  if (opening > closing) {
    return current >= opening || current < closing;
  }

  // Same opening and closing time means closed
  return false;
};

// ======================================================
// HELPER: ESCAPE REGEX INPUT
// ======================================================

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// ======================================================
// GET ALL APPROVED KITCHENS
// GET /api/user/kitchens
// ======================================================

export const getAllKitchens = async (req, res) => {
  try {
    const {
      search = "",
      cuisine = "",
      onlyOpen = "false",
      onlyVeg = "false",
      featured = "false",
      maxPrice,
      sortBy = "recommended",
      page = 1,
      limit = 12,
    } = req.query;

    // ------------------------------------------
    // 1. FIND APPROVED KITCHENS
    // ------------------------------------------

    const filter = {
      approvalStatus: "approved",
      verificationStatus: "verified",
    };

    // Search kitchen name, city, or cuisine
    if (search.trim()) {
      const searchRegex = new RegExp(
        escapeRegex(search.trim()),
        "i"
      );

      filter.$or = [
        { shopName: searchRegex },
        { city: searchRegex },
        { cuisine: searchRegex },
      ];
    }

    // Cuisine filter
    if (cuisine.trim()) {
      filter.cuisine = {
        $in: [new RegExp(`^${escapeRegex(cuisine.trim())}$`, "i")],
      };
    }

    // Vegetarian kitchens only
    if (onlyVeg === "true") {
      filter.isVeg = true;
    }

    // Featured kitchens only
    if (featured === "true") {
      filter.isFeatured = true;
    }

    const shops = await Shop.find(filter).lean();

    if (!shops.length) {
      return res.status(200).json({
        success: true,
        message: "No kitchens found",
        kitchens: [],
        pagination: {
          total: 0,
          page: Number(page),
          limit: Number(limit),
          totalPages: 0,
        },
      });
    }

    // ------------------------------------------
    // 2. GET AVAILABLE FOOD ITEMS AND MINIMUM PRICE
    // ------------------------------------------

    const shopIds = shops.map((shop) => shop._id);

    const foodPriceData = await FoodItem.aggregate([
      {
        $match: {
          shopId: { $in: shopIds },
          isAvailable: true,
        },
      },
      {
        $group: {
          _id: "$shopId",
          startingPrice: { $min: "$price" },
          foodItemCount: { $sum: 1 },
        },
      },
    ]);

    const priceMap = new Map(
      foodPriceData.map((item) => [
        item._id.toString(),
        {
          startingPrice: item.startingPrice,
          foodItemCount: item.foodItemCount,
        },
      ])
    );

    // ------------------------------------------
    // 3. GET SHOP SETTINGS
    // ------------------------------------------

    const settings = await ShopSettings.find({
      shopId: { $in: shopIds },
    }).lean();

    const settingsMap = new Map(
      settings.map((setting) => [
        setting.shopId.toString(),
        setting,
      ])
    );

    // ------------------------------------------
    // 4. PREPARE KITCHEN RESPONSE
    // ------------------------------------------

    let kitchens = shops
      .map((shop) => {
        const shopId = shop._id.toString();

        const priceDetails = priceMap.get(shopId);
        const shopSettings = settingsMap.get(shopId);

        // Skip kitchens that have no available food items
        if (!priceDetails) return null;

        const acceptingOrders =
          shopSettings?.acceptingOrders ?? true;

        const withinOperatingHours = isKitchenOpen(
          shop.openingTime,
          shop.closingTime
        );

        const isOpen = acceptingOrders && withinOperatingHours;

        return {
          _id: shop._id,
          id: shop._id,

          name: shop.shopName,
          shopName: shop.shopName,

          ownerName: shop.ownerName,
          shopType: shop.shopType,

          description: shop.description,

          image: shop.kitchenImage?.url || "",
          banner: shop.kitchenImage?.url || "",

          address: shop.address,
          city: shop.city,
          state: shop.state,

          cuisine: shop.cuisine || [],
          isVeg: shop.isVeg || false,

          isFeatured: shop.isFeatured || false,
          featuredBadge: shop.featuredBadge || "",

          openingTime: shop.openingTime,
          closingTime: shop.closingTime,

          startingPrice: priceDetails.startingPrice,
          foodItemCount: priceDetails.foodItemCount,

          deliveryTime: shop.estimatedDeliveryTime || 35,

          acceptingOrders,
          isOpen,

          // Rating will be connected after checking Review.js
          rating: 0,
          totalReviews: 0,
        };
      })
      .filter(Boolean);

    // ------------------------------------------
    // 5. FILTER BY MAXIMUM STARTING PRICE
    // ------------------------------------------

    if (maxPrice !== undefined && maxPrice !== "") {
      const maximum = Number(maxPrice);

      if (!Number.isFinite(maximum) || maximum < 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid maximum price",
        });
      }

      kitchens = kitchens.filter(
        (kitchen) => kitchen.startingPrice <= maximum
      );
    }

    // ------------------------------------------
    // 6. FILTER OPEN KITCHENS
    // ------------------------------------------

    if (onlyOpen === "true") {
      kitchens = kitchens.filter((kitchen) => kitchen.isOpen);
    }

    // ------------------------------------------
    // 7. SORT KITCHENS
    // ------------------------------------------

    switch (sortBy) {
      case "price-low":
        kitchens.sort(
          (a, b) => a.startingPrice - b.startingPrice
        );
        break;

      case "price-high":
        kitchens.sort(
          (a, b) => b.startingPrice - a.startingPrice
        );
        break;

      case "delivery":
        kitchens.sort(
          (a, b) => a.deliveryTime - b.deliveryTime
        );
        break;

      case "rating":
        kitchens.sort((a, b) => b.rating - a.rating);
        break;

      case "recommended":
      default:
        kitchens.sort(
          (a, b) =>
            Number(b.isFeatured) - Number(a.isFeatured)
        );
        break;
    }

    // ------------------------------------------
    // 8. PAGINATION
    // ------------------------------------------

    const pageNumber = Math.max(1, Number(page) || 1);
    const limitNumber = Math.min(
      50,
      Math.max(1, Number(limit) || 12)
    );

    const total = kitchens.length;
    const totalPages = Math.ceil(total / limitNumber);

    const paginatedKitchens = kitchens.slice(
      (pageNumber - 1) * limitNumber,
      pageNumber * limitNumber
    );

    // ------------------------------------------
    // 9. RESPONSE
    // ------------------------------------------

    return res.status(200).json({
      success: true,
      message: "Kitchens fetched successfully",
      kitchens: paginatedKitchens,
      pagination: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages,
      },
    });
  } catch (error) {
    console.error("Get All Kitchens Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch kitchens",
      error: error.message,
    });
  }
};

// ======================================================
// GET SINGLE KITCHEN DETAILS + MENU
// GET /api/user/kitchens/:shopId
// ======================================================

export const getKitchenDetails = async (req, res) => {
  try {
    const { shopId } = req.params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid kitchen ID.",
      });
    }

    // 1. Find approved kitchen
    const kitchen = await Shop.findOne({
      _id: shopId,
      approvalStatus: "approved",
      verificationStatus: "verified",
    }).lean();

    if (!kitchen) {
      return res.status(404).json({
        success: false,
        message: "Kitchen not found or not approved.",
      });
    }

    // 2. Get kitchen settings
    const settings = await ShopSettings.findOne({
      shopId: kitchen._id,
    }).lean();

    const acceptingOrders = settings
      ? settings.acceptingOrders
      : true;

    // 3. Get active categories for this kitchen
    const categories = await Category.find({
      shopId: kitchen._id,
      isActive: true,
    })
      .select("_id name description")
      .sort({ displayOrder: 1, name: 1 })
      .lean();

    // 4. Get available food items
    const foodItems = await FoodItem.find({
      shopId: kitchen._id,
      isAvailable: true,
    })
      .populate({
        path: "categoryId",
        select: "name isActive",
      })
      .select(
        "_id shopId categoryId name description price image foodType isAvailable"
      )
      .sort({ createdAt: -1 })
      .lean();

    // Only show food belonging to active categories.
    const activeCategoryIds = new Set(
      categories.map((category) => category._id.toString())
    );

    const menu = foodItems
      .filter((food) => {
        if (!food.categoryId) return false;

        return (
          food.categoryId.isActive !== false &&
          activeCategoryIds.has(food.categoryId._id.toString())
        );
      })
      .map((food) => ({
        id: food._id,
        name: food.name,
        description: food.description || "",
        price: food.price,
        image: food.image?.url || "",
        foodType: food.foodType || "veg",
        veg: food.foodType === "veg",
        category: food.categoryId?.name || "Other",
        categoryId: food.categoryId?._id,
        available: food.isAvailable,
      }));

    // 5. Calculate starting price
    const prices = menu
      .map((food) => Number(food.price))
      .filter((price) => Number.isFinite(price) && price > 0);

    const startingPrice =
      prices.length > 0 ? Math.min(...prices) : 0;

    // 6. Determine vegetarian status from available menu items
    const isPureVeg =
      menu.length > 0 &&
      menu.every((food) => food.foodType === "veg");

    // 7. Prepare response
    return res.status(200).json({
      success: true,
      message: "Kitchen details fetched successfully.",

      kitchen: {
        id: kitchen._id,
        name: kitchen.shopName,
        ownerName: kitchen.ownerName,
        description: kitchen.description || "",
        cuisine: kitchen.cuisine || [],

        image: kitchen.kitchenImage?.url || "",
        banner: kitchen.kitchenImage?.url || "",

        address: kitchen.address || "",
        city: kitchen.city || "",
        state: kitchen.state || "",
        pincode: kitchen.pincode || "",
        country: kitchen.country || "",

        openingTime: kitchen.openingTime || "",
        closingTime: kitchen.closingTime || "",

        acceptingOrders,
        featured: kitchen.isFeatured || false,
        badge: kitchen.featuredBadge || "",

        veg: isPureVeg,
        startingPrice,

        // These values aren't currently stored in your schemas.
        deliveryTime: null,
        deliveryFee: null,
        distance: null,

        // Real review aggregation can be added after confirming Review.js.
        rating: 0,
        reviews: 0,
      },

      categories: categories.map((category) => ({
        id: category._id,
        name: category.name,
        description: category.description || "",
      })),

      menu,
    });
  } catch (error) {
    console.error("Get Kitchen Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch kitchen details.",
      error: error.message,
    });
  }
};