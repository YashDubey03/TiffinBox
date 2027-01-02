import mongoose from "mongoose";
import Category from "../../models/Category.js";
import FoodItem from "../../models/FoodItem.js";
import Shop from "../../models/Shop.js";

// ======================================================
// GET ALL FOOD CATEGORIES
// ======================================================

export const getPublicFoodCategories = async (req, res) => {
  try {
    // Only approved and verified kitchens
    const approvedShops = await Shop.find({
      approvalStatus: "approved",
      verificationStatus: "verified",
    }).distinct("_id");

    const categories = await Category.aggregate([
      {
        $match: {
          shopId: { $in: approvedShops },
          isActive: true,
        },
      },

      {
        $lookup: {
          from: "fooditems",
          let: {
            categoryId: "$_id",
            shopId: "$shopId",
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$categoryId", "$$categoryId"] },
                    { $eq: ["$shopId", "$$shopId"] },
                    { $eq: ["$isAvailable", true] },
                  ],
                },
              },
            },
          ],
          as: "foods",
        },
      },

      {
        $addFields: {
          count: { $size: "$foods" },
        },
      },

      // Do not show empty categories
      {
        $match: {
          count: { $gt: 0 },
        },
      },

      {
        $project: {
          _id: 1,
          name: 1,
          description: 1,
          count: 1,
          image: 1,
        },
      },

      {
        $sort: {
          name: 1,
        },
      },
    ]);

    // Combine categories having the same name across kitchens.
    const categoryMap = new Map();

    categories.forEach((category) => {
      const key = category.name.trim().toLowerCase();

      if (!categoryMap.has(key)) {
        categoryMap.set(key, {
          id: key.replace(/\s+/g, "-"),
          name: category.name,
          subtitle: category.description || "",
          count: category.count,
          image: category.image?.url || "",
        });
      } else {
        const existing = categoryMap.get(key);
        existing.count += category.count;
      }
    });

    return res.status(200).json({
      success: true,
      count: categoryMap.size,
      categories: Array.from(categoryMap.values()),
    });
  } catch (error) {
    console.error("Get Public Food Categories Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch food categories",
      error: error.message,
    });
  }
};