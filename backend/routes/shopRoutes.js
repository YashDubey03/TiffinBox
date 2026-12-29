
import express from "express";

import {createShop,checkShopApplicationStatus  , getShopProfile ,updateShopProfile  , createFoodItem , getMyShops,updateMyShopProfile,  }  from "../controllers/shop/shopController.js";
import {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
 
} from "../controllers/shop/categoryController.js";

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












// createFoodItem
router.post(
  "/:shopId/food-items",
  protect,
  authorizeRoles("shop"),
  requireApprovedShop,
  uploadFoodImage,
  createFoodItem
);

export default router;