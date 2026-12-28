
import mongoose from "mongoose";
import Category from "../../models/Category.js";
import FoodItem from "../../models/FoodItem.js";
import cloudinary from "../../config/cloudinary.js";

const uploadImage = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "tiffinbox/food-items",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(buffer);
  });

// CREATE FOOD ITEM
export const createFoodItem = async (req, res) => {
  try {
    const {
      categoryId,
      name,
      description,
      price,
      isAvailable,
    } = req.body;

    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Valid category ID is required",
      });
    }

    if (!name?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Food name is required",
      });
    }

    const numericPrice = Number(price);

    if (
      price === undefined ||
      price === "" ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid food price",
      });
    }

    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found in your shop",
      });
    }

    if (!category.isActive) {
      return res.status(400).json({
        success: false,
        message: "Cannot add food to an inactive category",
      });
    }

    let image = { url: "", publicId: "" };

    if (req.file) {
      const uploaded = await uploadImage(req.file.buffer);

      image = {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      };
    }

    const foodItem = await FoodItem.create({
      shopId: req.shop._id,
      categoryId,
      name: name.trim(),
      description: description || "",
      price: numericPrice,
      isAvailable:
        isAvailable === undefined
          ? true
          : isAvailable === "true" || isAvailable === true,
      image,
    });

    return res.status(201).json({
      success: true,
      message: "Food item created successfully",
      foodItem,
    });
  } catch (error) {
    console.error("Create Food Item:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create food item",
    });
  }
};

// GET ALL FOOD ITEMS UNDER A CATEGORY
export const getCategoryFoodItems = async (req, res) => {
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

    const foodItems = await FoodItem.find({
      categoryId,
      shopId: req.shop._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: foodItems.length,
      foodItems,
    });
  } catch (error) {
    console.error("Get Category Food Items:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch food items",
    });
  }
};

// GET SINGLE FOOD ITEM
export const getSingleFoodItem = async (req, res) => {
  try {
    const { foodId } = req.params;

    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const foodItem = await FoodItem.findOne({
      _id: foodId,
      shopId: req.shop._id,
    }).populate("categoryId", "name isActive");

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    return res.status(200).json({
      success: true,
      foodItem,
    });
  } catch (error) {
    console.error("Get Single Food Item:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch food item",
    });
  }
};

// UPDATE FOOD ITEM
export const updateFoodItem = async (req, res) => {
  try {
    const { foodId } = req.params;
    const {
      categoryId,
      name,
      description,
      price,
      isAvailable,
    } = req.body;

    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const foodItem = await FoodItem.findOne({
      _id: foodId,
      shopId: req.shop._id,
    });

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    if (categoryId !== undefined) {
      if (!mongoose.isValidObjectId(categoryId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category ID",
        });
      }

      const category = await Category.findOne({
        _id: categoryId,
        shopId: req.shop._id,
        isActive: true,
      });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Active category not found",
        });
      }

      foodItem.categoryId = categoryId;
    }

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Food name cannot be empty",
        });
      }

      foodItem.name = name.trim();
    }

    if (description !== undefined) {
      foodItem.description = description;
    }

    if (price !== undefined) {
      const numericPrice = Number(price);

      if (
        price === "" ||
        !Number.isFinite(numericPrice) ||
        numericPrice < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid food price",
        });
      }

      foodItem.price = numericPrice;
    }

    if (isAvailable !== undefined) {
      if (
        isAvailable !== true &&
        isAvailable !== false &&
        isAvailable !== "true" &&
        isAvailable !== "false"
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid availability value",
        });
      }

      foodItem.isAvailable = isAvailable === true || isAvailable === "true";
    }

    if (req.file) {
      const uploaded = await uploadImage(req.file.buffer);

      if (foodItem.image?.publicId) {
        try {
          await cloudinary.uploader.destroy(
            foodItem.image.publicId
          );
        } catch (imageError) {
          console.error("Old image cleanup failed:", imageError);
        }
      }

      foodItem.image = {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      };
    }

    await foodItem.save();

    return res.status(200).json({
      success: true,
      message: "Food item updated successfully",
      foodItem,
    });
  } catch (error) {
    console.error("Update Food Item:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update food item",
    });
  }
};

// DELETE FOOD ITEM
export const deleteFoodItem = async (req, res) => {
  try {
    const { foodId } = req.params;

    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const foodItem = await FoodItem.findOne({
      _id: foodId,
      shopId: req.shop._id,
    });

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    if (foodItem.image?.publicId) {
      try {
        await cloudinary.uploader.destroy(
          foodItem.image.publicId
        );
      } catch (imageError) {
        console.error("Cloudinary deletion failed:", imageError);
      }
    }

    await foodItem.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Food item deleted successfully",
    });
  } catch (error) {
    console.error("Delete Food Item:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete food item",
    });
  }
};

// TOGGLE FOOD AVAILABILITY
export const toggleFoodAvailability = async (req, res) => {
  try {
    const { foodId } = req.params;

    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    const foodItem = await FoodItem.findOne({
      _id: foodId,
      shopId: req.shop._id,
    });

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    foodItem.isAvailable = !foodItem.isAvailable;

    await foodItem.save();

    return res.status(200).json({
      success: true,
      message: "Food availability updated",
      foodItem,
    });
  } catch (error) {
    console.error("Toggle Availability:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update availability",
    });
  }
};