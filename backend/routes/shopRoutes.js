
import express from "express";

import {createShop,checkShopApplicationStatus  , getShopProfile ,updateShopProfile  , getMyShops,updateMyShopProfile,  }  from "../controllers/shop/shopController.js";
import {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
 
} from "../controllers/shop/categoryController.js";
import {
   createFoodItem,
  getAllFoodItems,
  getCategoryFoodItems,
  getSingleFoodItem,
  updateFoodItem,
  deleteFoodItem,
  toggleFoodAvailability,

} from "../controllers/shop/foodItemController.js"

import {
  createMealPlan,
  getAllMealPlans,
  getSingleMealPlan,
  updateMealPlan,
  toggleMealPlanStatus,
  deleteMealPlan,
} from "../controllers/shop/mealPlanController.js";


import {
    createDailyMenu,
  getMonthlyDailyMenus,
  getDailyMenuByDate,
  updateDailyMenu,
  toggleDailyMenuStatus,
  toggleDailyMenuItemAvailability,
  deleteDailyMenuItem,
  deleteDailyMenu,
}  from "../controllers/shop/dailyMenuController.js"

import {
    getShopReviews,
  getShopReviewStats,
  replyToReview,
} from "../controllers/shop/reviewController.js"


import {
  getShopSettings,
  updateShopSettings,
} from "../controllers/shop/settingsController.js";


import {protect} from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import requireApprovedShop from "../middleware/requireApprovedShop.js"; 
import uploadFoodImage from "../middleware/uploadFoodImage.js";
import uploadCreateShopImages from "../middleware/uploadCreateShopImages.js"
import uploadShopProfileImages from "../middleware/uploadShopProfileImages.js" 


const router = express.Router();

// Create Shop Application
router.post(
  "/create",
  protect,
  authorizeRoles("shop"),
  uploadCreateShopImages,
  createShop
);
// shop approval route 
router.get(
  "/application-status",
  protect,
  authorizeRoles("shop"),
  checkShopApplicationStatus
);


// shop profile
router.get(
  "/:shopId/profile",
  protect,
  authorizeRoles("shop"),
  getShopProfile
);

// update shop details  at time of shop creation
router.put(
  "/:shopId/profile",
  protect,
  authorizeRoles("shop"),
  uploadCreateShopImages,
  updateShopProfile
);

// get shop details at my shop page 
router.get(
  "/my-shops",
  protect,
  authorizeRoles("shop"),
  getMyShops
);

// update shop profile at my shop page 
router.patch(
  "/:shopId/my-profile",
  protect,
  authorizeRoles("shop"),
uploadShopProfileImages ,
  updateMyShopProfile
);

// ---------------------category routes --------------------------------


// createCategory
router.post(
  "/:shopId/categories",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  createCategory
);
// get all categories
router.get(
  "/:shopId/categories",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getAllCategories
);
//getSingleCategory 

router.get(
  "/:shopId/categories/:categoryId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getSingleCategory
);
//updateCategory 
router.put(
  "/:shopId/categories/:categoryId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateCategory
);

// deleteCategory 
router.delete(
  "/:shopId/categories/:categoryId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  deleteCategory
);




// --------------- FOOD ITEM ROUTES -----------------

// 1. CREATE FOOD ITEM
router.post(
  "/:shopId/food-items",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  uploadFoodImage,
  createFoodItem
);

// 2. GET ALL FOOD ITEMS
router.get(
  "/:shopId/food-items",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getAllFoodItems
);

// 3. GET FOOD ITEMS BY CATEGORY
router.get(
  "/:shopId/categories/:categoryId/food-items",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getCategoryFoodItems
);

// 4. GET SINGLE FOOD ITEM
router.get(
  "/:shopId/food-items/:foodId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getSingleFoodItem
);

// 5. UPDATE FOOD ITEM
router.put(
  "/:shopId/food-items/:foodId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  uploadFoodImage,
  updateFoodItem
);

// 6. DELETE FOOD ITEM PERMANENTLY
router.delete(
  "/:shopId/food-items/:foodId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  deleteFoodItem
);

// 7. TOGGLE FOOD AVAILABILITY
router.patch(
  "/:shopId/food-items/:foodId/availability",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  toggleFoodAvailability
);







// --------------- MEAL PLAN ROUTES -----------------

// 1. CREATE MEAL PLAN
router.post(
  "/:shopId/plans",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  createMealPlan
);

// 2. GET ALL MEAL PLANS
router.get(
  "/:shopId/plans",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getAllMealPlans
);

// 3. GET SINGLE MEAL PLAN
router.get(
  "/:shopId/plans/:planId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getSingleMealPlan
);

// 4. UPDATE MEAL PLAN
router.put(
  "/:shopId/plans/:planId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateMealPlan
);

// 5. TOGGLE MEAL PLAN STATUS
router.patch(
  "/:shopId/plans/:planId/status",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  toggleMealPlanStatus
);

// 6. DELETE MEAL PLAN
router.delete(
  "/:shopId/plans/:planId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  deleteMealPlan
);




// -------------------------------------- DAILY MENU ROUTES -------------------------------


// 1. CREATE DAILY MENU
router.post(
  "/:shopId/daily-menus",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  createDailyMenu
);

// 2. GET MONTHLY CALENDAR MENUS
router.get(
  "/:shopId/daily-menus",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getMonthlyDailyMenus
);

// 3. GET MENU FOR PARTICULAR DATE
router.get(
  "/:shopId/daily-menus/:date",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getDailyMenuByDate
);

// 4. UPDATE DAILY MENU
router.put(
  "/:shopId/daily-menus/:date",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateDailyMenu
);

// 5. ACTIVATE / DEACTIVATE DAILY MENU
router.patch(
  "/:shopId/daily-menus/:date/status",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  toggleDailyMenuStatus
);

// 6. TOGGLE INDIVIDUAL MENU ITEM AVAILABILITY
router.patch(
  "/:shopId/daily-menus/:date/items/:menuItemId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  toggleDailyMenuItemAvailability
);

// 7. DELETE INDIVIDUAL MENU ITEM
router.delete(
  "/:shopId/daily-menus/:date/items/:menuItemId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  deleteDailyMenuItem
);

// 8. DELETE COMPLETE DAILY MENU
router.delete(
  "/:shopId/daily-menus/:date",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  deleteDailyMenu
);





// ----------------------------review routes --------------------------------


router.get(
  "/:shopId/reviews",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getShopReviews
);

router.get(
  "/:shopId/reviews/stats",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getShopReviewStats
);

router.patch(
  "/:shopId/reviews/:reviewId/reply",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  replyToReview
);


// ==========================================
// SHOP SETTINGS
// ==========================================

// GET SHOP SETTINGS
router.get(
  "/:shopId/settings",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getShopSettings
);

// UPDATE SHOP SETTINGS
router.put(
  "/:shopId/settings",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateShopSettings
);


export default router;