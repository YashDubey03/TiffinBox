
import mongoose from "mongoose";
import Category from "../../models/Category.js";
import FoodItem from "../../models/FoodItem.js";
import {cloudinary} from "../../config/cloudinary.js";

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
  let uploadedImage = null;

  try {
    const {
      categoryId,
      categoryName,
      name,
      description,
      price,
      foodType,
      isAvailable,
    } = req.body;

    const shopId = req.shop._id;

    // 1. VALIDATE FOOD NAME
    if (
      typeof name !== "string" ||
      !name.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Food name is required",
      });
    }

    if (name.trim().length > 80) {
      return res.status(400).json({
        success: false,
        message: "Food name cannot exceed 80 characters",
      });
    }

    // 2. VALIDATE CATEGORY INPUT
    if (!categoryId && !categoryName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Select an existing category or enter a new category name",
      });
    }

    if (
      categoryId &&
      !mongoose.isValidObjectId(categoryId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    if (
      categoryName !== undefined &&
      (
        typeof categoryName !== "string" ||
        categoryName.trim().length > 50
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Category name must be a valid string of maximum 50 characters",
      });
    }

    // 3. VALIDATE PRICE
    const numericPrice = Number(price);

    if (
      price === undefined ||
      price === null ||
      price === "" ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 1
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid food price (minimum ₹1)",
      });
    }

    // 4. VALIDATE FOOD TYPE
    if (!["veg", "non-veg"].includes(foodType)) {
      return res.status(400).json({
        success: false,
        message: "Food type must be veg or non-veg",
      });
    }

    // 5. VALIDATE DESCRIPTION
    if (
      description !== undefined &&
      (
        typeof description !== "string" ||
        description.length > 500
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Description cannot exceed 500 characters",
      });
    }

    // 6. VALIDATE AVAILABILITY
    let availability = true;

    if (isAvailable !== undefined) {
      if (
        ![true, false, "true", "false"].includes(isAvailable)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid availability value",
        });
      }

      availability =
        isAvailable === true || isAvailable === "true";
    }

    // 7. IMAGE IS REQUIRED
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Food item image is required",
      });
    }

    // 8. RESOLVE CATEGORY
    let category;

    if (categoryId) {
      // EXISTING CATEGORY
      category = await Category.findOne({
        _id: categoryId,
        shopId,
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
    } else {
      // FIND OR CREATE CATEGORY USING NAME
      const trimmedCategoryName = categoryName.trim();
      const normalizedName =
        trimmedCategoryName.toLowerCase();

      category = await Category.findOne({
        shopId,
        normalizedName,
      });

      if (category && !category.isActive) {
        return res.status(400).json({
          success: false,
          message: "This category exists but is inactive. Activate it first.",
        });
      }

      if (!category) {
        try {
          category = await Category.create({
            shopId,
            name: trimmedCategoryName,
            description: "",
            displayOrder: 0,
          });
        } catch (categoryError) {
          // HANDLE SIMULTANEOUS CATEGORY CREATION
          if (categoryError.code === 11000) {
            category = await Category.findOne({
              shopId,
              normalizedName,
            });

            if (!category) {
              throw categoryError;
            }

            if (!category.isActive) {
              return res.status(400).json({
                success: false,
                message: "This category exists but is inactive",
              });
            }
          } else {
            throw categoryError;
          }
        }
      }
    }

    // 9. UPLOAD IMAGE TO CLOUDINARY
    const uploaded = await uploadImage(req.file.buffer);

    uploadedImage = uploaded;

    // 10. CREATE FOOD ITEM
    const foodItem = await FoodItem.create({
      shopId,
      categoryId: category._id,
      name: name.trim(),
      description: description?.trim() || "",
      image: {
        url: uploaded.secure_url,
        publicId: uploaded.public_id,
      },
      foodType,
      price: numericPrice,
      isAvailable: availability,
    });

    // 11. SUCCESS RESPONSE
    return res.status(201).json({
      success: true,
      message: "Food item created successfully",
      category: {
        _id: category._id,
        name: category.name,
      },
      foodItem,
    });

  } catch (error) {
    console.error("Create Food Item:", error);

    // CLEAN UP IMAGE IF FOOD ITEM CREATION FAILED
    if (uploadedImage?.public_id) {
      try {
        await cloudinary.uploader.destroy(
          uploadedImage.public_id
        );
      } catch (imageError) {
        console.error(
          "Uploaded image cleanup failed:",
          imageError
        );
      }
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create food item",
    });
  }
};



// GET ALL FOOD ITEMS OF LOGGED-IN SHOP
export const getAllFoodItems = async (req, res) => {
  try {
    // 1. Get shop ID from authenticated shop
    const shopId = req.shop._id;

    // 2. Optional filters
    const { categoryId, foodType, isAvailable, search } = req.query;

    const filter = {
      shopId,
    };

    // 3. Filter by category
    if (categoryId) {
      if (!mongoose.isValidObjectId(categoryId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category ID",
        });
      }

      filter.categoryId = categoryId;
    }

    // 4. Filter by food type
    if (foodType) {
      if (!["veg", "non-veg"].includes(foodType)) {
        return res.status(400).json({
          success: false,
          message: "Food type must be veg or non-veg",
        });
      }

      filter.foodType = foodType;
    }

    // 5. Filter by availability
    if (isAvailable !== undefined) {
      if (!["true", "false"].includes(isAvailable)) {
        return res.status(400).json({
          success: false,
          message: "isAvailable must be true or false",
        });
      }

      filter.isAvailable = isAvailable === "true";
    }

    // 6. Search by food name
    if (search && search.trim()) {
      filter.name = {
        $regex: search.trim(),
        $options: "i",
      };
    }

    // 7. Fetch food items
    const foodItems = await FoodItem.find(filter)
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });

    // 8. Return response
    return res.status(200).json({
      success: true,
      count: foodItems.length,
      foodItems,
    });

  } catch (error) {
    console.error("Get All Food Items:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch food items",
    });
  }
};


// GET ALL FOOD ITEMS UNDER A CATEGORY
export const getCategoryFoodItems = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { isAvailable } = req.query;

    // 1. VALIDATE CATEGORY ID
    if (!mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    // 2. VALIDATE AVAILABILITY FILTER
    if (
      isAvailable !== undefined &&
      !["true", "false"].includes(isAvailable)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid availability filter",
      });
    }

    // 3. CHECK CATEGORY OWNERSHIP
    const category = await Category.findOne({
      _id: categoryId,
      shopId: req.shop._id,
    }).select("name description isActive");

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // 4. BUILD FOOD ITEM FILTER
    const filter = {
      categoryId,
      shopId: req.shop._id,
    };

    if (isAvailable !== undefined) {
      filter.isAvailable = isAvailable === "true";
    }

    // 5. FETCH FOOD ITEMS
    const foodItems = await FoodItem.find(filter)
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });

    // 6. SUCCESS RESPONSE
    return res.status(200).json({
      success: true,
      category,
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

    // 1. VALIDATE FOOD ID
    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    // 2. FETCH FOOD ITEM
    const foodItem = await FoodItem.findOne({
      _id: foodId,
      shopId: req.shop._id,
    }).populate("categoryId", "name isActive");

    // 3. CHECK FOOD ITEM
    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    // 4. CHECK CATEGORY REFERENCE
    if (!foodItem.categoryId) {
      return res.status(404).json({
        success: false,
        message: "Associated category not found",
      });
    }

    // 5. SUCCESS RESPONSE
    return res.status(200).json({
      success: true,
      message: "Food item fetched successfully",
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
  let uploadedImage = null;

  try {
    const { foodId } = req.params;

    const {
      categoryId,
      categoryName,
      name,
      description,
      price,
      foodType,
      isAvailable,
    } = req.body;

    const shopId = req.shop._id;

    // 1. VALIDATE FOOD ID
    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    // 2. FIND FOOD ITEM
    const foodItem = await FoodItem.findOne({
      _id: foodId,
      shopId,
    });

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: "Food item not found",
      });
    }

    // 3. VALIDATE CATEGORY INPUT
    const hasCategoryId =
      categoryId !== undefined && categoryId !== "";

    const hasCategoryName =
      categoryName !== undefined;

    if (hasCategoryId && hasCategoryName) {
      return res.status(400).json({
        success: false,
        message: "Provide either categoryId or categoryName, not both",
      });
    }

    // 4. UPDATE USING EXISTING CATEGORY ID
    if (hasCategoryId) {
      if (!mongoose.isValidObjectId(categoryId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category ID",
        });
      }

      const category = await Category.findOne({
        _id: categoryId,
        shopId,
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
          message: "Cannot assign food to an inactive category",
        });
      }

      foodItem.categoryId = category._id;
    }

    // 5. UPDATE OR CREATE CATEGORY USING NAME
    if (hasCategoryName) {
      if (
        typeof categoryName !== "string" ||
        !categoryName.trim() ||
        categoryName.trim().length > 50
      ) {
        return res.status(400).json({
          success: false,
          message: "Enter a valid category name (maximum 50 characters)",
        });
      }

      const trimmedCategoryName = categoryName.trim();

      const normalizedName =
        trimmedCategoryName.toLowerCase();

      let category = await Category.findOne({
        shopId,
        normalizedName,
      });

      if (category && !category.isActive) {
        return res.status(400).json({
          success: false,
          message: "This category is inactive. Activate it first.",
        });
      }

      // CREATE CATEGORY IF NOT FOUND
      if (!category) {
        try {
          category = await Category.create({
            shopId,
            name: trimmedCategoryName,
            description: "",
            displayOrder: 0,
          });
        } catch (categoryError) {
          // HANDLE DUPLICATE CATEGORY RACE CONDITION
          if (categoryError.code === 11000) {
            category = await Category.findOne({
              shopId,
              normalizedName,
            });

            if (!category) {
              throw categoryError;
            }

            if (!category.isActive) {
              return res.status(400).json({
                success: false,
                message: "This category is inactive",
              });
            }
          } else {
            throw categoryError;
          }
        }
      }

      foodItem.categoryId = category._id;
    }

    // 6. UPDATE FOOD NAME
    if (name !== undefined) {
      if (
        typeof name !== "string" ||
        !name.trim() ||
        name.trim().length > 80
      ) {
        return res.status(400).json({
          success: false,
          message: "Food name must be between 1 and 80 characters",
        });
      }

      foodItem.name = name.trim();
    }

    // 7. UPDATE DESCRIPTION
    if (description !== undefined) {
      if (
        typeof description !== "string" ||
        description.length > 500
      ) {
        return res.status(400).json({
          success: false,
          message: "Description cannot exceed 500 characters",
        });
      }

      foodItem.description = description.trim();
    }

    // 8. UPDATE PRICE
    if (price !== undefined) {
      const numericPrice = Number(price);

      if (
        price === "" ||
        price === null ||
        !Number.isFinite(numericPrice) ||
        numericPrice < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Food price must be at least ₹1",
        });
      }

      foodItem.price = numericPrice;
    }

    // 9. UPDATE FOOD TYPE
    if (foodType !== undefined) {
      if (!["veg", "non-veg"].includes(foodType)) {
        return res.status(400).json({
          success: false,
          message: "Food type must be veg or non-veg",
        });
      }

      foodItem.foodType = foodType;
    }

    // 10. UPDATE AVAILABILITY
    if (isAvailable !== undefined) {
      if (
        ![true, false, "true", "false"].includes(isAvailable)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid availability value",
        });
      }

      foodItem.isAvailable =
        isAvailable === true || isAvailable === "true";
    }

    // 11. UPLOAD NEW IMAGE IF PROVIDED
    const oldPublicId = foodItem.image?.publicId;

    if (req.file) {
      uploadedImage = await uploadImage(req.file.buffer);

      foodItem.image = {
        url: uploadedImage.secure_url,
        publicId: uploadedImage.public_id,
      };
    }

    // 12. SAVE UPDATED FOOD ITEM
    await foodItem.save();

    // 13. DELETE OLD CLOUDINARY IMAGE AFTER SUCCESSFUL SAVE
    if (
      uploadedImage &&
      oldPublicId &&
      oldPublicId !== uploadedImage.public_id
    ) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (imageError) {
        console.error(
          "Old image cleanup failed:",
          imageError
        );
      }
    }

    // 14. SUCCESS RESPONSE
    const updatedFoodItem = await FoodItem.findOne({
      _id: foodItem._id,
      shopId,
    }).populate("categoryId", "name isActive");

    return res.status(200).json({
      success: true,
      message: "Food item updated successfully",
      foodItem: updatedFoodItem,
    });

  } catch (error) {
    console.error("Update Food Item:", error);

    // CLEAN UP NEW IMAGE IF DATABASE UPDATE FAILED
    if (uploadedImage?.public_id) {
      try {
        await cloudinary.uploader.destroy(
          uploadedImage.public_id
        );
      } catch (imageError) {
        console.error(
          "New image cleanup failed:",
          imageError
        );
      }
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update food item",
    });
  }
};


// DELETE FOOD ITEM (PERMANENT DELETE)
export const deleteFoodItem = async (req, res) => {
  try {
    const { foodId } = req.params;

    // 1. Validate food ID
    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    // 2. Find food item belonging to the logged-in shop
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

    // 3. Store Cloudinary public ID before deleting document
    const imagePublicId = foodItem.image?.publicId;

    // 4. Permanently delete food item from MongoDB
    await foodItem.deleteOne();

    // 5. Delete image from Cloudinary
    if (imagePublicId) {
      try {
        await cloudinary.uploader.destroy(imagePublicId);
      } catch (imageError) {
        console.error(
          "Cloudinary image deletion failed:",
          imageError
        );
      }
    }

    // 6. Send success response
    return res.status(200).json({
      success: true,
      message: "Food item deleted permanently",
      deletedFoodId: foodId,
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

    // 1. Validate food ID
    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid food ID",
      });
    }

    // 2. Find food item belonging to logged-in shop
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

    // 3. Toggle availability
    foodItem.isAvailable = !foodItem.isAvailable;

    // 4. Save updated food item
    await foodItem.save();

    // 5. Return updated availability
    return res.status(200).json({
      success: true,
      message: foodItem.isAvailable
        ? "Food item is now available"
        : "Food item is now unavailable",
      foodItem: {
        _id: foodItem._id,
        name: foodItem.name,
        isAvailable: foodItem.isAvailable,
      },
    });

  } catch (error) {
    console.error("Toggle Availability:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update food availability",
    });
  }
};