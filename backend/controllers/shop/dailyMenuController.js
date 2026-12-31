
import mongoose from "mongoose";
import DailyMenu from "../../models/DailyMenu.js";

// ======================================================
// DATE VALIDATION
// ======================================================

const isValidDate = (date) => {
  if (typeof date !== "string") return false;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
};

const isValidMonth = (month) => {
  if (typeof month !== "string") return false;

  if (!/^\d{4}-\d{2}$/.test(month)) {
    return false;
  }

  const [year, monthNumber] = month.split("-").map(Number);

  return (
    year >= 1000 &&
    monthNumber >= 1 &&
    monthNumber <= 12
  );
};

// ======================================================
// VALIDATE MENU DATA
// ======================================================

const validateMenuData = (body) => {
  const {
    menuName,
    description,
    dishes,
    price,
    image,
  } = body;

  if (
    typeof menuName !== "string" ||
    !menuName.trim()
  ) {
    return "Menu name is required.";
  }

  if (menuName.trim().length > 100) {
    return "Menu name cannot exceed 100 characters.";
  }

  if (
    description !== undefined &&
    typeof description !== "string"
  ) {
    return "Invalid menu description.";
  }

  if (
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 1
  ) {
    return "Please provide a valid tiffin price.";
  }

  if (!Array.isArray(dishes) || dishes.length === 0) {
    return "At least one dish is required.";
  }

  const validDishes = [];

  for (const dish of dishes) {
    const name =
      typeof dish === "string"
        ? dish.trim()
        : typeof dish?.name === "string"
        ? dish.name.trim()
        : "";

    if (!name) {
      return "Every dish must have a name.";
    }

    if (name.length > 100) {
      return "Dish names cannot exceed 100 characters.";
    }

    validDishes.push({ name });
  }

  if (description && description.length > 500) {
    return "Description cannot exceed 500 characters.";
  }

  if (
    image !== undefined &&
    image !== null &&
    typeof image !== "object"
  ) {
    return "Invalid image information.";
  }

  const imageUrl = image?.url || "";

  if (typeof imageUrl !== "string") {
    return "Invalid image URL.";
  }

  if (imageUrl && imageUrl.length > 2000) {
    return "Image URL is too long.";
  }

  return {
    menuName: menuName.trim(),
    description: description?.trim() || "",
    dishes: validDishes,
    price,
    image: {
      url: imageUrl.trim(),
      publicId: image?.publicId || "",
    },
  };
};

// ======================================================
// 1. CREATE DAILY MENU
// POST /api/shop/:shopId/daily-menus
// ======================================================

export const createDailyMenu = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { date } = req.body;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Shop ID.",
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid menu date (YYYY-MM-DD).",
      });
    }

    const validatedData = validateMenuData(req.body);

    if (typeof validatedData === "string") {
      return res.status(400).json({
        success: false,
        message: validatedData,
      });
    }

    // Check whether menu already exists
    const existingMenu = await DailyMenu.findOne({
      shopId: req.shop._id,
      date,
    });

    if (existingMenu) {
      return res.status(409).json({
        success: false,
        message: "A menu already exists for this date. Please edit the existing menu.",
      });
    }

    const menu = await DailyMenu.create({
      shopId: req.shop._id,
      date,
      ...validatedData,
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: "Daily tiffin menu created successfully.",
      data: menu,
    });

  } catch (error) {
    console.error("Create daily menu error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A menu already exists for this date.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error while creating daily menu.",
    });
  }
};

// ======================================================
// 2. GET MONTHLY MENUS
// GET /api/shop/:shopId/daily-menus?month=YYYY-MM
// ======================================================

export const getMonthlyMenus = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { month } = req.query;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Shop ID.",
      });
    }

    if (!isValidMonth(month)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid month (YYYY-MM).",
      });
    }

    const menus = await DailyMenu.find({
      shopId: req.shop._id,
      date: {
        $regex: `^${month}-`,
      },
    }).sort({ date: 1 });

    return res.status(200).json({
      success: true,
      count: menus.length,
      data: {
        menus,
      },
    });

  } catch (error) {
    console.error("Get monthly menus error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching monthly menus.",
    });
  }
};

// ======================================================
// 3. GET MENU FOR SELECTED DATE
// GET /api/shop/:shopId/daily-menus/:date
// ======================================================

export const getDailyMenuByDate = async (req, res) => {
  try {
    const { shopId, date } = req.params;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Shop ID.",
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format. Use YYYY-MM-DD.",
      });
    }

    const menu = await DailyMenu.findOne({
      shopId: req.shop._id,
      date,
    });

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "No daily menu found for this date.",
      });
    }

    return res.status(200).json({
      success: true,
      data: menu,
    });

  } catch (error) {
    console.error("Get daily menu error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching daily menu.",
    });
  }
};

// ======================================================
// 4. UPDATE DAILY MENU
// PUT /api/shop/:shopId/daily-menus/:date
// ======================================================

export const updateDailyMenu = async (req, res) => {
  try {
    const { shopId, date } = req.params;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Shop ID.",
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format.",
      });
    }

    const validatedData = validateMenuData(req.body);

    if (typeof validatedData === "string") {
      return res.status(400).json({
        success: false,
        message: validatedData,
      });
    }

    const menu = await DailyMenu.findOneAndUpdate(
      {
        shopId: req.shop._id,
        date,
      },
      {
        $set: validatedData,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found for this date.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Daily menu updated successfully.",
      data: menu,
    });

  } catch (error) {
    console.error("Update daily menu error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating daily menu.",
    });
  }
};

// ======================================================
// 5. ACTIVATE / DEACTIVATE DAILY MENU
// PATCH /api/shop/:shopId/daily-menus/:date/status
// ======================================================

export const updateDailyMenuStatus = async (req, res) => {
  try {
    const { shopId, date } = req.params;
    const { isActive } = req.body;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Shop ID.",
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format.",
      });
    }

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false.",
      });
    }

    const menu = await DailyMenu.findOneAndUpdate(
      {
        shopId: req.shop._id,
        date,
      },
      {
        $set: { isActive },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: isActive
        ? "Daily menu activated successfully."
        : "Daily menu deactivated successfully.",
      data: menu,
    });

  } catch (error) {
    console.error("Update daily menu status error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating menu status.",
    });
  }
};

// ======================================================
// 6. DELETE DAILY MENU
// DELETE /api/shop/:shopId/daily-menus/:date
// ======================================================

export const deleteDailyMenu = async (req, res) => {
  try {
    const { shopId, date } = req.params;

    if (!mongoose.isValidObjectId(shopId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Shop ID.",
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format.",
      });
    }

    const menu = await DailyMenu.findOneAndDelete({
      shopId: req.shop._id,
      date,
    });

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Daily menu deleted successfully.",
      data: menu,
    });

  } catch (error) {
    console.error("Delete daily menu error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting daily menu.",
    });
  }
};