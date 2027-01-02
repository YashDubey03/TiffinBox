import FoodItem from "../../models/FoodItem.js";
import Category from "../../models/Category.js";
import Shop from "../../models/Shop.js";

// ======================================================
// GET PUBLIC FOOD ITEMS
// ======================================================

export const getPublicFoodItems = async (req, res) => {
  try {
    const {
      categoryId,
      search,
      vegOnly,
      maxPrice,
      sortBy = "popular",
    } = req.query;

    // ------------------------------------------
    // 1. GET APPROVED SHOPS
    // ------------------------------------------

    const approvedShops = await Shop.find({
      approvalStatus: "approved",
      verificationStatus: "verified",
    }).distinct("_id");

    // ------------------------------------------
    // 2. BASE FOOD QUERY
    // ------------------------------------------

    const query = {
      shopId: { $in: approvedShops },
      isAvailable: true,
    };

    // ------------------------------------------
    // 3. CATEGORY FILTER
    // ------------------------------------------

    if (categoryId && categoryId !== "all") {
      const categoryName = categoryId
        .replace(/-/g, " ");

      const matchingCategories = await Category.find({
        shopId: { $in: approvedShops },
        isActive: true,
        name: {
          $regex: `^${categoryName}$`,
          $options: "i",
        },
      }).select("_id");

      query.categoryId = {
        $in: matchingCategories.map((category) => category._id),
      };
    }

    // ------------------------------------------
    // 4. VEGETARIAN FILTER
    // ------------------------------------------

    if (vegOnly === "true") {
      query.foodType = "veg";
    }

    // ------------------------------------------
    // 5. MAXIMUM PRICE FILTER
    // ------------------------------------------

    if (maxPrice !== undefined && maxPrice !== "") {
      const price = Number(maxPrice);

      if (!Number.isFinite(price) || price < 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid maximum price",
        });
      }

      query.price = { $lte: price };
    }

    // ------------------------------------------
    // 6. SEARCH FILTER
    // ------------------------------------------

    if (search?.trim()) {
      const searchRegex = {
        $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      };

      query.$or = [
        { name: searchRegex },
        { description: searchRegex },
      ];
    }

    // ------------------------------------------
    // 7. SORTING
    // ------------------------------------------

    let sort = {};

    switch (sortBy) {
      case "price-low":
        sort = { price: 1 };
        break;

      case "price-high":
        sort = { price: -1 };
        break;

      case "rating":
        // Rating integration can be added using Review aggregation.
        sort = { createdAt: -1 };
        break;

      case "popular":
      default:
        // Temporary fallback until popularity is calculated
        // from actual order data.
        sort = { createdAt: -1 };
        break;
    }

    // ------------------------------------------
    // 8. FETCH FOOD ITEMS
    // ------------------------------------------

    const foodItems = await FoodItem.find(query)
      .populate({
        path: "shopId",
        select: "shopName kitchenImage",
      })
      .populate({
        path: "categoryId",
        select: "name",
      })
      .sort(sort)
      .lean();

    // ------------------------------------------
    // 9. FORMAT RESPONSE
    // ------------------------------------------

    const formattedFoods = foodItems
      .filter((food) => food.shopId && food.categoryId)
      .map((food) => ({
        id: food._id,

        name: food.name,

        description: food.description || "",

        price: food.price,

        image: food.image?.url || "",

        foodType: food.foodType,

        veg: food.foodType === "veg",

        popular: false,

        rating: 0,

        reviews: 0,

        time: null,

        kitchen: food.shopId.shopName,

        kitchenId: food.shopId._id,

        category: food.categoryId.name
          .toLowerCase()
          .replace(/\s+/g, "-"),

        categoryName: food.categoryId.name,

        originalPrice: null,
      }));

    return res.status(200).json({
      success: true,
      count: formattedFoods.length,
      foodItems: formattedFoods,
    });
  } catch (error) {
    console.error("Get Public Food Items Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch food items",
      error: error.message,
    });
  }
};