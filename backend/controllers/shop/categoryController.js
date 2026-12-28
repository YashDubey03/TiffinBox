
import mongoose from "mongoose";
import Category from "../../models/Category.js";
import FoodItem from "../../models/FoodItem.js";

// CREATE CATEGORY
export const createCategory = async (req, res) => {
  try {
    const { name, description, displayOrder, isActive } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    const category = await Category.create({
      shopId: req.shop._id,
      name: name.trim(),
      description: description || "",
      displayOrder: displayOrder ?? 0,
      isActive: isActive ?? true,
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
    };

    if (isActive !== undefined) {
      if (!["true", "false"].includes(isActive)) {
        return res.status(400).json({
          success: false,
          message: "Invalid isActive value",
        });
      }

      filter.isActive = isActive === "true";
    }

    if (search?.trim()) {
      filter.name = {
        $regex: search.trim(),
        $options: "i",
      };
    }

    const categories = await Category.find(filter)
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    const counts = await FoodItem.aggregate([
      {
        $match: {
          shopId: new mongoose.Types.ObjectId(
            req.shop._id
          ),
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
    }).sort({ createdAt: -1 });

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
      category.description = description;
    }

    if (displayOrder !== undefined) {
      const order = Number(displayOrder);

      if (!Number.isFinite(order) || order < 0) {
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

    const items = await FoodItem.find({
      categoryId,
      shopId: req.shop._id,
    }).select("image.publicId");

    // Remove Cloudinary images before deleting records.
    const { default: cloudinary } = await import(
      "../../config/cloudinary.js"
    );

    for (const item of items) {
      if (item.image?.publicId) {
        try {
          await cloudinary.uploader.destroy(
            item.image.publicId
          );
        } catch (imageError) {
          console.error("Image deletion failed:", imageError);
        }
      }
    }

    await FoodItem.deleteMany({
      categoryId,
      shopId: req.shop._id,
    });

    await Category.deleteOne({
      _id: categoryId,
      shopId: req.shop._id,
    });

    return res.status(200).json({
      success: true,
      message: "Category and associated food items deleted",
      deletedFoodItems: items.length,
    });
  } catch (error) {
    console.error("Delete Category:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete category",
    });
  }
};