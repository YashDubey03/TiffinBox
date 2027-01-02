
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
  getMonthlyMenus,
  getDailyMenuByDate,
  updateDailyMenu,
  updateDailyMenuStatus,
  deleteDailyMenu,
}  from "../controllers/shop/dailyMenuController.js"



import {
  getShopOrders,
  getSingleOrder,
  updateOrderStatus,
  getOrderStats,
} from "../controllers/shop/orderController.js";



import {
  getShopSubscriptions,
  getSubscriptionDetails,
  getSubscriptionMeals,
  updateMealDelivery,
  pauseSubscription,
  resumeSubscription,
  cancelSubscription,
} from "../controllers/shop/subscriptionController.js";


import {
  getShopCustomers,
  getSingleShopCustomer,
} from "../controllers/shop/customerController.js";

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


// CREATE DAILY MENU
router.post(
  "/:shopId/daily-menus",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  createDailyMenu
);

// GET MONTHLY MENUS
router.get(
  "/:shopId/daily-menus",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getMonthlyMenus
);

// GET MENU FOR SELECTED DATE + MEAL TYPE
router.get(
  "/:shopId/daily-menus/:date/:mealType",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getDailyMenuByDate
);

// UPDATE DAILY MENU
router.put(
  "/:shopId/daily-menus/:date/:mealType",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateDailyMenu
);

// ACTIVATE / DEACTIVATE MENU
router.patch(
  "/:shopId/daily-menus/:date/:mealType/status",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateDailyMenuStatus
);

// DELETE DAILY MENU
router.delete(
  "/:shopId/daily-menus/:date/:mealType",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  deleteDailyMenu
);




//----------------------------- ORDER MANAGEMENT ROUTES -------------------------------


// 1. GET ALL ORDERS
router.get(
  "/:shopId/orders",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getShopOrders
);

// 2. GET ORDER STATISTICS
router.get(
  "/:shopId/orders/stats",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getOrderStats
);

// 3. GET SINGLE ORDER
router.get(
  "/:shopId/orders/:orderId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getSingleOrder
);

// 4. UPDATE ORDER STATUS
router.patch(
  "/:shopId/orders/:orderId/status",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateOrderStatus
);


// ==========================================
// SUBSCRIPTION MANAGEMENT ROUTES
// ==========================================

// 1. GET ALL SHOP SUBSCRIPTIONS
router.get(
  "/:shopId/subscriptions",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getShopSubscriptions
);

// 2. GET SINGLE SUBSCRIPTION DETAILS
router.get(
  "/:shopId/subscriptions/:subscriptionId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getSubscriptionDetails
);

// 3. GET SUBSCRIPTION MEAL CALENDAR
router.get(
  "/:shopId/subscriptions/:subscriptionId/meals",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getSubscriptionMeals
);

// 4. UPDATE INDIVIDUAL MEAL DELIVERY STATUS
router.patch(
  "/:shopId/subscriptions/meals/:mealId/delivery",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  updateMealDelivery
);

// 5. PAUSE SUBSCRIPTION
router.patch(
  "/:shopId/subscriptions/:subscriptionId/pause",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  pauseSubscription
);

// 6. RESUME SUBSCRIPTION
router.patch(
  "/:shopId/subscriptions/:subscriptionId/resume",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  resumeSubscription
);

// 7. CANCEL SUBSCRIPTION
router.patch(
  "/:shopId/subscriptions/:subscriptionId/cancel",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  cancelSubscription
);



// ==========================================
// CUSTOMER MANAGEMENT ROUTES
// ==========================================

// GET ALL CUSTOMERS
router.get(
  "/:shopId/customers",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getShopCustomers
);

// GET SINGLE CUSTOMER DETAILS
router.get(
  "/:shopId/customers/:customerId",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  getSingleShopCustomer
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