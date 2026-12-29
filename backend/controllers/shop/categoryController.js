
import mongoose from "mongoose";
import Category from "../../models/Category.js";
import FoodItem from "../../models/FoodItem.js";

// CREATE CATEGORY

export const createCategory = async (req, res) => {
  try {
    const {
      name,
      description = "",
      isActive = true,
    } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    if (typeof description !== "string") {
      return res.status(400).json({
        success: false,
        message: "Description must be a string",
      });
    }

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Invalid category status",
      });
    }

    const category = await Category.create({
      shopId: req.shop._id,
      name: name.trim(),
      description: description.trim(),
      isActive,
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      category,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Category already exists",
      });
    }

    console.error("Create Category:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create category",
    });
  }
};

// GET ALL CATEGORIES

export const getAllCategories = async (req, res) => {
  try {
    const { isActive, search } = req.query;

    const filter = {
      shopId: req.shop._id,
      isDeleted: false,
    };

    // STATUS FILTER
    if (isActive !== undefined) {
      if (!["true", "false"].includes(isActive)) {
        return res.status(400).json({
          success: false,
          message: "Invalid isActive value",
        });
      }

      filter.isActive = isActive === "true";
    }

    // SEARCH FILTER
    if (search?.trim()) {
      const escapedSearch = search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.name = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    // FETCH CATEGORIES
    const categories = await Category.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    // COUNT FOOD ITEMS
    const counts = await FoodItem.aggregate([
      {
        $match: {
          shopId: new mongoose.Types.ObjectId(
            req.shop._id
          ),
          isDeleted: false,
        },
      },
      {
        $group: {
          _id: "$categoryId",
          count: { $sum: 1 },
        },
      },
    ]);

    const countMap = new Map(
      counts.map((item) => [
        item._id.toString(),
        item.count,
      ])
    );

    // ATTACH FOOD ITEM COUNTS
    const result = categories.map((category) => ({
      ...category,
      foodItemCount:
        countMap.get(category._id.toString()) || 0,
    }));

    return res.status(200).json({
      success: true,
      count: result.length,
      categories: result,
    });

  } catch (error) {
    console.error("Get Categories:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
    });
  }
};

// GET SINGLE CATEGORY WITH FOOD ITEMS
export const getSingleCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    }).lean();

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const foodItems = await FoodItem.find({
      categoryId,
      shopId: req.shop._id,
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      category: {
        ...category,
        foodItems,
        foodItemCount: foodItems.length,
      },
    });

  } catch (error) {
    console.error("Get Single Category:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch category",
    });
  }
};

// UPDATE CATEGORY
export const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { name, description, displayOrder, isActive } = req.body;

    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category name cannot be empty",
        });
      }

      category.name = name.trim();
    }

    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Description must be a string",
        });
      }

      category.description = description.trim();
    }

    if (displayOrder !== undefined) {
      const order = Number(displayOrder);

      if (!Number.isInteger(order) || order < 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid display order",
        });
      }

      category.displayOrder = order;
    }

    if (isActive !== undefined) {
      if (typeof isActive !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "isActive must be boolean",
        });
      }

      category.isActive = isActive;
    }

    await category.save();

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Category name already exists",
      });
    }

    console.error("Update Category:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update category",
    });
  }
};


// DELETE CATEGORY AND ITS FOOD ITEMS

export const deleteCategory = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { categoryId } = req.params;

    // Validate category ID
    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    let deletedFoodItems = 0;
    let deletedCategory = null;

    // Execute both deletions in one transaction
    await session.withTransaction(async () => {
      // Find category belonging to the logged-in shop
      const category = await Category.findOne({
        _id: categoryId,
        shopId: req.shop._id,
      }).session(session);

      if (!category) {
        const error = new Error("Category not found");
        error.statusCode = 404;
        throw error;
      }

      // Permanently delete associated food items
      const foodResult = await FoodItem.deleteMany(
        {
          categoryId: category._id,
          shopId: req.shop._id,
        },
        { session }
      );

      deletedFoodItems = foodResult.deletedCount;

      // Permanently delete category
      deletedCategory = await Category.findOneAndDelete(
        {
          _id: category._id,
          shopId: req.shop._id,
        },
        { session }
      );

      if (!deletedCategory) {
        throw new Error("Failed to delete category");
      }
    });

    return res.status(200).json({
      success: true,
      message: "Category and associated food items permanently deleted",
      deletedCategory: {
        id: deletedCategory._id,
        name: deletedCategory.name,
      },
      deletedFoodItems,
    });

  } catch (error) {
    console.error("Delete Category Error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to permanently delete category",
    });

  } finally {
    await session.endSession();
  }
};




// toggle allows the shop owner to activate/deactivate a category

// TOGGLE CATEGORY STATUS
export const toggleCategoryStatus = async (req, res) => {
  try {
    const { categoryId } = req.params;

    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    category.isActive = !category.isActive;

    await category.save();

    return res.status(200).json({
      success: true,
      message: `Category ${
        category.isActive ? "activated" : "deactivated"
      } successfully`,
      category,
    });

  } catch (error) {
    console.error("Toggle Category Status:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update category status",
    });
  }
};