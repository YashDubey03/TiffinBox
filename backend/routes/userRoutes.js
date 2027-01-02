
import express from "express";

import {
  getAllKitchens,
  getKitchenDetails ,
} from "../controllers/user/kitchenController.js";


import {
  getPublicFoodCategories,
} from "../controllers/user/foodCategoryController.js";


import {
  getPublicFoodItems,
} from "../controllers/user/publicFoodController.js";


import {
  getPublicDailyMenu,
} from "../controllers/user/dailyMenuController.js";



const router = express.Router();


// -------------------- kitchen routes  ------------------

// GET ALL KITCHENS
router.get("/kitchens", getAllKitchens);


// GET SINGLE KITCHEN DETAILS + MENU
router.get("/kitchens/:shopId", getKitchenDetails);





// -----------------catefgory routes --------------------------



// PUBLIC FOOD CATEGORIES
router.get(
  "/food-categories",
  getPublicFoodCategories
);

// PUBLIC FOOD ITEMS
router.get(
  "/food-items",
  getPublicFoodItems
);



// CUSTOMER DAILY MENU
router.get("/daily-menu", getPublicDailyMenu);

export default router;