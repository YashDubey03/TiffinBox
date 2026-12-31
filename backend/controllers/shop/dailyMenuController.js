
import mongoose from "mongoose";
import DailyMenu from "../../models/DailyMenu.js";
import FoodItem from "../../models/FoodItem.js";

// ==========================================
// HELPER 1: VALIDATE DATE
// ==========================================

const isValidDate = (date) => {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const parsedDate = new Date(`${date}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date
  );
};

// ==========================================
// HELPER 2: VALIDATE MONTH
// ==========================================

const isValidMonth = (month) => {
  return (
    typeof month === "string" &&
    /^\d{4}-(0[1-9]|1[0-2])$/.test(month)
  );
};

// ==========================================
// HELPER 3: NORMALIZE FOOD TYPE
// ==========================================

const normalizeFoodType = (foodType) => {
  const value = foodType || "veg";

  if (!["veg", "non-veg", "egg"].includes(value)) {
    throw new Error(
      "Food type must be veg, non-veg or egg"
    );
  }

  return value;
};

// ==========================================
// HELPER 4: VALIDATE AND PREPARE MENU ITEMS
// Supports Food Management + Custom Dishes
// ==========================================

const validateMenuItems = async (items, shopId) => {
  if (!Array.isArray(items)) {
    throw new Error("Items must be an array");
  }

  const foodItemIds = items
    .filter(
      (item) =>
        typeof item === "string" ||
        (item && item.foodItemId)
    )
    .map((item) =>
      String(
        typeof item === "string"
          ? item
          : item.foodItemId
      )
    );

  // Validate existing FoodItem IDs.
  if (
    foodItemIds.some(
      (id) => !mongoose.isValidObjectId(id)
    )
  ) {
    throw new Error("One or more food item IDs are invalid");
  }

  // Prevent adding the same FoodItem more than once.
  const uniqueFoodItemIds = [...new Set(foodItemIds)];

  if (uniqueFoodItemIds.length !== foodItemIds.length) {
    throw new Error(
      "Duplicate food items are not allowed"
    );
  }

  // Fetch FoodItems belonging to this shop.
  const foodItems = uniqueFoodItemIds.length
    ? await FoodItem.find({
        _id: { $in: uniqueFoodItemIds },
        shopId,
      })
        .select(
          "name description price foodType image isAvailable"
        )
        .lean()
    : [];

  if (foodItems.length !== uniqueFoodItemIds.length) {
    throw new Error(
      "One or more food items do not belong to your shop or do not exist"
    );
  }

  const foodItemMap = new Map(
    foodItems.map((food) => [
      food._id.toString(),
      food,
    ])
  );

  const preparedItems = [];
  const customNames = new Set();

  for (const item of items) {
    // --------------------------------------
    // Backward compatibility:
    // Accept an existing FoodItem ID string.
    // --------------------------------------

    const foodItemId =
      typeof item === "string"
        ? item
        : item?.foodItemId || null;

    if (foodItemId) {
      const food = foodItemMap.get(
        String(foodItemId)
      );

      if (!food) {
        throw new Error(
          "Food item does not belong to this shop"
        );
      }

    const preparedItem = {
  foodItemId: food._id,
  name: food.name,
  description: food.description || "",
  price: food.price,
  image: {
    url: food.image?.url || "",
    publicId: food.image?.publicId || "",
  },
  foodType: food.foodType || "veg",
  available:
    typeof item === "object" &&
    typeof item.available === "boolean"
      ? item.available
      : true,
  source: "food-management",
};

// Preserve the embedded DailyMenu item ID.
if (
  typeof item === "object" &&
  item._id &&
  mongoose.isValidObjectId(item._id)
) {
  preparedItem._id = item._id;
}

preparedItems.push(preparedItem);

      continue;
    }

    // --------------------------------------
    // Custom daily dish
    // --------------------------------------

    if (!item || typeof item !== "object") {
      throw new Error("Invalid daily menu item");
    }

    const name =
      typeof item.name === "string"
        ? item.name.trim()
        : "";

    if (!name) {
      throw new Error(
        "Custom dish name is required"
      );
    }

    if (name.length > 100) {
      throw new Error(
        "Dish name cannot exceed 100 characters"
      );
    }

    const price = Number(item.price);

    if (!Number.isFinite(price) || price < 1) {
      throw new Error(
        `Please provide a valid price for ${name}`
      );
    }

    const normalizedName = name.toLowerCase();

    if (customNames.has(normalizedName)) {
      throw new Error(
        `Duplicate custom dish: ${name}`
      );
    }

    customNames.add(normalizedName);

    const description =
      typeof item.description === "string"
        ? item.description.trim()
        : "";

    if (description.length > 500) {
      throw new Error(
        `Description for ${name} cannot exceed 500 characters`
      );
    }

    const image = {
      url:
        typeof item.image?.url === "string"
          ? item.image.url.trim()
          : "",
      publicId:
        typeof item.image?.publicId === "string"
          ? item.image.publicId.trim()
          : "",
    };

    const preparedItem = {
      name,
      description,
      price,
      image,
      foodType: normalizeFoodType(item.foodType),
      available:
        typeof item.available === "boolean"
          ? item.available
          : true,
      source: "custom",
    };

    // Preserve embedded subdocument ID during updates
    // when a valid existing ID is supplied.
    if (
      item._id &&
      mongoose.isValidObjectId(item._id)
    ) {
      preparedItem._id = item._id;
    }

    preparedItems.push(preparedItem);
  }

  return preparedItems;
};

// ==========================================
// HELPER 5: POPULATE DAILY MENU
// ==========================================

const populateDailyMenu = (query) => {
  return query.populate({
    path: "items.foodItemId",
    select:
      "name description categoryId price foodType image isAvailable",
  });
};

// ==========================================
// 1. CREATE DAILY MENU
// ==========================================

export const createDailyMenu = async (req, res) => {
  try {
    const shopId = req.shop._id;
    const { date, items, active } = req.body;

    if (!date || !isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide a valid date in YYYY-MM-DD format",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please add at least one menu item",
      });
    }

    if (
      active !== undefined &&
      typeof active !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "Active must be true or false",
      });
    }

    const existingMenu = await DailyMenu.findOne({
      shopId,
      date,
    });

    if (existingMenu) {
      return res.status(409).json({
        success: false,
        message:
          "A daily menu already exists for this date",
      });
    }

    const validatedItems = await validateMenuItems(
      items,
      shopId
    );

    const dailyMenu = await DailyMenu.create({
      shopId,
      date,
      items: validatedItems,
      active:
        active !== undefined ? active : true,
    });

    const populatedMenu = await populateDailyMenu(
      DailyMenu.findById(dailyMenu._id)
    );

    return res.status(201).json({
      success: true,
      message: "Daily menu created successfully",
      menu: populatedMenu,
    });
  } catch (error) {
    console.error("Create Daily Menu Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message:
          "A daily menu already exists for this date",
      });
    }

    return res.status(400).json({
      success: false,
      message:
        error.message || "Unable to create daily menu",
    });
  }
};

// ==========================================
// 2. GET MONTHLY CALENDAR MENUS
// ==========================================

export const getMonthlyDailyMenus = async (req, res) => {
  try {
    const shopId = req.shop._id;
    const { month } = req.query;

    if (!month || !isValidMonth(month)) {
      return res.status(400).json({
        success: false,
        message: "Please provide month in YYYY-MM format",
      });
    }

    const startDate = `${month}-01`;

    const [year, monthNumber] = month
      .split("-")
      .map(Number);

    const lastDay = new Date(
      Date.UTC(year, monthNumber, 0)
    ).getUTCDate();

    const endDate = `${month}-${String(lastDay).padStart(
      2,
      "0"
    )}`;

    const menus = await DailyMenu.find({
      shopId,
      date: {
        $gte: startDate,
        $lte: endDate,
      },
    })
      .select("date active items createdAt updatedAt")
      .sort({ date: 1 })
      .lean();

    const calendarMenus = menus.map((menu) => ({
      _id: menu._id,
      date: menu.date,
      active: menu.active,
      itemCount: menu.items.length,
      availableCount: menu.items.filter(
        (item) => item.available
      ).length,
      createdAt: menu.createdAt,
      updatedAt: menu.updatedAt,
    }));

    return res.status(200).json({
      success: true,
      month,
      totalMenus: calendarMenus.length,
      menus: calendarMenus,
    });
  } catch (error) {
    console.error(
      "Get Monthly Daily Menus Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to fetch monthly daily menus",
    });
  }
};

// ==========================================
// 3. GET MENU FOR PARTICULAR DATE
// ==========================================

export const getDailyMenuByDate = async (req, res) => {
  try {
    const shopId = req.shop._id;
    const { date } = req.params;

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date. Use YYYY-MM-DD format",
      });
    }

    const menu = await populateDailyMenu(
      DailyMenu.findOne({
        shopId,
        date,
      })
    );

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "No daily menu found for this date",
        menu: null,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Daily menu fetched successfully",
      menu,
    });
  } catch (error) {
    console.error("Get Daily Menu Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch daily menu",
    });
  }
};

// ==========================================
// 4. UPDATE DAILY MENU
// ==========================================

export const updateDailyMenu = async (req, res) => {
  try {
    const shopId = req.shop._id;
    const { date } = req.params;
    const { items, active } = req.body;

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date. Use YYYY-MM-DD format",
      });
    }

    if (
      items === undefined &&
      active === undefined
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide items or active status to update",
      });
    }

    if (
      active !== undefined &&
      typeof active !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "Active must be true or false",
      });
    }

    const menu = await DailyMenu.findOne({
      shopId,
      date,
    });

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found for this date",
      });
    }

    if (items !== undefined) {
      if (!Array.isArray(items)) {
        return res.status(400).json({
          success: false,
          message: "Items must be an array",
        });
      }

      const validatedItems = await validateMenuItems(
        items,
        shopId
      );

      menu.items = validatedItems;
    }

    if (active !== undefined) {
      menu.active = active;
    }

    await menu.save();

    const populatedMenu = await populateDailyMenu(
      DailyMenu.findById(menu._id)
    );

    return res.status(200).json({
      success: true,
      message: "Daily menu updated successfully",
      menu: populatedMenu,
    });
  } catch (error) {
    console.error("Update Daily Menu Error:", error);

    return res.status(400).json({
      success: false,
      message:
        error.message || "Unable to update daily menu",
    });
  }
};

// ==========================================
// 5. ACTIVATE / DEACTIVATE DAILY MENU
// ==========================================

export const toggleDailyMenuStatus = async (req, res) => {
  try {
    const shopId = req.shop._id;
    const { date } = req.params;
    const { active } = req.body;

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date. Use YYYY-MM-DD format",
      });
    }

    if (typeof active !== "boolean") {
      return res.status(400).json({
        success: false,
        message:
          "Please provide active as true or false",
      });
    }

    const menu = await DailyMenu.findOneAndUpdate(
      { shopId, date },
      { $set: { active } },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found for this date",
      });
    }

    return res.status(200).json({
      success: true,
      message: active
        ? "Daily menu activated successfully"
        : "Daily menu deactivated successfully",
      menu,
    });
  } catch (error) {
    console.error(
      "Toggle Daily Menu Status Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Unable to change daily menu status",
    });
  }
};

// ==========================================
// 6. TOGGLE INDIVIDUAL ITEM AVAILABILITY
// Uses embedded menu item _id
// ==========================================

export const toggleDailyMenuItemAvailability = async (
  req,
  res
) => {
  try {
    const shopId = req.shop._id;
    const { date, menuItemId } = req.params;
    const { available } = req.body;

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date. Use YYYY-MM-DD format",
      });
    }

    if (!mongoose.isValidObjectId(menuItemId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid daily menu item ID",
      });
    }

    if (typeof available !== "boolean") {
      return res.status(400).json({
        success: false,
        message:
          "Please provide available as true or false",
      });
    }

    const menu = await DailyMenu.findOne({
      shopId,
      date,
    });

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found",
      });
    }

    const menuItem = menu.items.id(menuItemId);

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found for this date",
      });
    }

    menuItem.available = available;

    await menu.save();

    const populatedMenu = await populateDailyMenu(
      DailyMenu.findById(menu._id)
    );

    return res.status(200).json({
      success: true,
      message: available
        ? "Menu item marked as available"
        : "Menu item marked as unavailable",
      menu: populatedMenu,
    });
  } catch (error) {
    console.error(
      "Toggle Daily Menu Item Availability Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to update menu item availability",
    });
  }
};

// ==========================================
// 7. DELETE INDIVIDUAL ITEM FROM DAILY MENU
// Uses embedded menu item _id
// ==========================================

export const deleteDailyMenuItem = async (req, res) => {
  try {
    const shopId = req.shop._id;
    const { date, menuItemId } = req.params;

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date. Use YYYY-MM-DD format",
      });
    }

    if (!mongoose.isValidObjectId(menuItemId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid daily menu item ID",
      });
    }

    const menu = await DailyMenu.findOne({
      shopId,
      date,
    });

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found",
      });
    }

    const menuItem = menu.items.id(menuItemId);

    if (!menuItem) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found for this date",
      });
    }

    menuItem.deleteOne();

    await menu.save();

    const populatedMenu = await populateDailyMenu(
      DailyMenu.findById(menu._id)
    );

    return res.status(200).json({
      success: true,
      message:
        "Menu item removed from daily menu successfully",
      menu: populatedMenu,
    });
  } catch (error) {
    console.error(
      "Delete Daily Menu Item Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to remove menu item from daily menu",
    });
  }
};

// ==========================================
// 8. DELETE COMPLETE DAILY MENU
// ==========================================

export const deleteDailyMenu = async (req, res) => {
  try {
    const shopId = req.shop._id;
    const { date } = req.params;

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date. Use YYYY-MM-DD format",
      });
    }

    const menu = await DailyMenu.findOneAndDelete({
      shopId,
      date,
    });

    if (!menu) {
      return res.status(404).json({
        success: false,
        message: "Daily menu not found for this date",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Complete daily menu deleted successfully",
    });
  } catch (error) {
    console.error("Delete Daily Menu Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete daily menu",
    });
  }
};
