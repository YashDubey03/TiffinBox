
import DailyMenu from "../../models/DailyMenu.js";

// GET CUSTOMER DAILY MENU
// GET /api/user/daily-menu?date=2027-01-02&mealType=lunch

export const getPublicDailyMenu = async (req, res) => {
  try {
    const { date, mealType, search } = req.query;

    // Validate date
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({
        success: false,
        message: "A valid date (YYYY-MM-DD) is required",
      });
    }

    // Validate meal type if provided
    if (
      mealType &&
      !["lunch", "dinner"].includes(mealType.toLowerCase())
    ) {
      return res.status(400).json({
        success: false,
        message: "Meal type must be lunch or dinner",
      });
    }

    const query = {
      date,
      isActive: true,
    };

    if (mealType) {
      query.mealType = mealType.toLowerCase();
    }

    // Fetch menus from all kitchens
    const menus = await DailyMenu.find(query)
      .populate({
        path: "shopId",
        select: "shopName approvalStatus",
      })
      .sort({ mealType: 1, createdAt: -1 })
      .lean();

    // Only show approved kitchens
    let formattedMenus = menus
      .filter(
        (menu) =>
          menu.shopId &&
          menu.shopId.approvalStatus === "approved"
      )
      .map((menu) => ({
        id: menu._id.toString(),
        menuId: menu._id,
        kitchenId: menu.shopId._id.toString(),
        kitchenName: menu.shopId.shopName,

        name: menu.menuName,
        description: menu.description || "",
        dishes: (menu.dishes || []).map(
          (dish) => dish.name
        ),

        price: menu.price,
        category:
          menu.mealType === "lunch" ? "Lunch" : "Dinner",
        mealType: menu.mealType,

        date: menu.date,
      }));

    // Search by menu, kitchen or dish name
    if (search?.trim()) {
      const searchTerm = search.trim().toLowerCase();

      formattedMenus = formattedMenus.filter((menu) => {
        return (
          menu.name.toLowerCase().includes(searchTerm) ||
          menu.kitchenName.toLowerCase().includes(searchTerm) ||
          menu.description.toLowerCase().includes(searchTerm) ||
          menu.dishes.some((dish) =>
            dish.toLowerCase().includes(searchTerm)
          )
        );
      });
    }

    return res.status(200).json({
      success: true,
      count: formattedMenus.length,
      date,
      data: formattedMenus,
    });
  } catch (error) {
    console.error("Public Daily Menu Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch daily menu",
      error: error.message,
    });
  }
};
