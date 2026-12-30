
import mongoose from "mongoose";
import MealPlan from "../../models/MealPlan.js";

// ============================================
// CREATE MEAL PLAN
// POST /api/shop/plans
// ============================================

export const createMealPlan = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const {
      name,
      type,
      duration,
      price,
      meals,
      description,
    } = req.body;

    // Required field validation
    if (!name || !type || duration === undefined || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required meal plan details.",
      });
    }

    const validTypes = ["Daily", "Weekly", "Monthly", "Custom"];

    if (!validTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid meal plan type.",
      });
    }

    const parsedDuration = Number(duration);
    const parsedPrice = Number(price);
    const parsedMeals = meals === undefined ? 1 : Number(meals);

    if (
      !name.trim() ||
      !Number.isInteger(parsedDuration) ||
      parsedDuration < 1 ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0 ||
      !Number.isInteger(parsedMeals) ||
      parsedMeals < 1 ||
      parsedMeals > 4
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid meal plan details.",
      });
    }

    // Fixed duration validation
    const expectedDurations = {
      Daily: 1,
      Weekly: 7,
      Monthly: 30,
    };

    if (
      type !== "Custom" &&
      parsedDuration !== expectedDurations[type]
    ) {
      return res.status(400).json({
        success: false,
        message: `Duration for ${type} plan must be ${expectedDurations[type]} days.`,
      });
    }

    const mealPlan = await MealPlan.create({
      shopId,
      name: name.trim(),
      type,
      duration: parsedDuration,
      price: parsedPrice,
      meals: parsedMeals,
      description: description?.trim() || "",
    });

    return res.status(201).json({
      success: true,
      message: "Meal plan created successfully.",
      mealPlan,
    });

  } catch (error) {
    console.error("Create Meal Plan Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create meal plan.",
      error: error.message,
    });
  }
};

// ============================================
// GET ALL MEAL PLANS
// GET /api/shop/plans
// ============================================

export const getAllMealPlans = async (req, res) => {
  try {
    const shopId = req.shop._id;

    const mealPlans = await MealPlan.find({ shopId })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalPlans: mealPlans.length,
      activePlans: mealPlans.filter(
        (plan) => plan.isActive
      ).length,
      mealPlans: mealPlans.map((plan) => ({
        ...plan.toObject(),
        status: plan.isActive ? "Active" : "Inactive",
      })),
    });

  } catch (error) {
    console.error("Get Meal Plans Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch meal plans.",
      error: error.message,
    });
  }
};

// ============================================
// GET SINGLE MEAL PLAN
// GET /api/shop/plans/:planId
// ============================================

export const getSingleMealPlan = async (req, res) => {
  try {
    const { planId } = req.params;
    const shopId = req.shop._id;

    if (!mongoose.isValidObjectId(planId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid meal plan ID.",
      });
    }

    const mealPlan = await MealPlan.findOne({
      _id: planId,
      shopId,
    });

    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: "Meal plan not found.",
      });
    }

    return res.status(200).json({
      success: true,
      mealPlan: {
        ...mealPlan.toObject(),
        status: mealPlan.isActive ? "Active" : "Inactive",
      },
    });

  } catch (error) {
    console.error("Get Single Meal Plan Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch meal plan.",
      error: error.message,
    });
  }
};

// ============================================
// UPDATE MEAL PLAN
// PUT /api/shop/plans/:planId
// ============================================

export const updateMealPlan = async (req, res) => {
  try {
    const { planId } = req.params;
    const shopId = req.shop._id;

    if (!mongoose.isValidObjectId(planId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid meal plan ID.",
      });
    }

    const mealPlan = await MealPlan.findOne({
      _id: planId,
      shopId,
    });

    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: "Meal plan not found.",
      });
    }

    const {
      name,
      type,
      duration,
      price,
      meals,
      description,
    } = req.body;

    const validTypes = ["Daily", "Weekly", "Monthly", "Custom"];

    const updatedType = type ?? mealPlan.type;
    const updatedDuration =
      duration !== undefined ? Number(duration) : mealPlan.duration;
    const updatedPrice =
      price !== undefined ? Number(price) : mealPlan.price;
    const updatedMeals =
      meals !== undefined ? Number(meals) : mealPlan.meals;
    const updatedName =
      name !== undefined ? name.trim() : mealPlan.name;

    if (!validTypes.includes(updatedType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid meal plan type.",
      });
    }

    if (
      !updatedName ||
      !Number.isInteger(updatedDuration) ||
      updatedDuration < 1 ||
      !Number.isFinite(updatedPrice) ||
      updatedPrice <= 0 ||
      !Number.isInteger(updatedMeals) ||
      updatedMeals < 1 ||
      updatedMeals > 4
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid meal plan details.",
      });
    }

    const expectedDurations = {
      Daily: 1,
      Weekly: 7,
      Monthly: 30,
    };

    if (
      updatedType !== "Custom" &&
      updatedDuration !== expectedDurations[updatedType]
    ) {
      return res.status(400).json({
        success: false,
        message: `Duration for ${updatedType} plan must be ${expectedDurations[updatedType]} days.`,
      });
    }

    mealPlan.name = updatedName;
    mealPlan.type = updatedType;
    mealPlan.duration = updatedDuration;
    mealPlan.price = updatedPrice;
    mealPlan.meals = updatedMeals;

    if (description !== undefined) {
      mealPlan.description = description.trim();
    }

    await mealPlan.save();

    return res.status(200).json({
      success: true,
      message: "Meal plan updated successfully.",
      mealPlan: {
        ...mealPlan.toObject(),
        status: mealPlan.isActive ? "Active" : "Inactive",
      },
    });

  } catch (error) {
    console.error("Update Meal Plan Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update meal plan.",
      error: error.message,
    });
  }
};

// ============================================
// TOGGLE MEAL PLAN STATUS
// PATCH /api/shop/plans/:planId/status
// ============================================

export const toggleMealPlanStatus = async (req, res) => {
  try {
    const { planId } = req.params;
    const shopId = req.shop._id;

    if (!mongoose.isValidObjectId(planId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid meal plan ID.",
      });
    }

    const mealPlan = await MealPlan.findOne({
      _id: planId,
      shopId,
    });

    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: "Meal plan not found.",
      });
    }

    mealPlan.isActive = !mealPlan.isActive;

    await mealPlan.save();

    return res.status(200).json({
      success: true,
      message: `Meal plan ${
        mealPlan.isActive ? "activated" : "deactivated"
      } successfully.`,
      mealPlan: {
        ...mealPlan.toObject(),
        status: mealPlan.isActive ? "Active" : "Inactive",
      },
    });

  } catch (error) {
    console.error("Toggle Meal Plan Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update meal plan status.",
      error: error.message,
    });
  }
};

// ============================================
// DELETE MEAL PLAN
// DELETE /api/shop/plans/:planId
// ============================================

export const deleteMealPlan = async (req, res) => {
  try {
    const { planId } = req.params;
    const shopId = req.shop._id;

    if (!mongoose.isValidObjectId(planId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid meal plan ID.",
      });
    }

    const mealPlan = await MealPlan.findOneAndDelete({
      _id: planId,
      shopId,
    });

    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: "Meal plan not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Meal plan deleted successfully.",
    });

  } catch (error) {
    console.error("Delete Meal Plan Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete meal plan.",
      error: error.message,
    });
  }
};