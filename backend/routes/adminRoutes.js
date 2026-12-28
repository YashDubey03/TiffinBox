
import express from "express";

import {
  loginAdmin,
  getAdminMe,
  logoutAdmin,
  updateShopStatus,
  getPendingShopApprovals,
  getShopDetails, getAllKitchenOwners
  
} from  "../controllers/admin/adminController.js";


import protectAdmin from "../middleware/adminAuthMiddleware.js";

const router = express.Router();

// Admin Login
router.post("/login", loginAdmin);

// Get Admin Profile
router.get("/me", protectAdmin, getAdminMe);

// Admin Logout
router.post("/logout", protectAdmin, logoutAdmin);

// status update route 
router.patch(
  "/owners/:id/status",
  protectAdmin,
  updateShopStatus
);

// Get all kitchen owners
router.get(
  "/owners",
  protectAdmin,
  getAllKitchenOwners
);


// get all pending requests 
router.get(
  "/owners/approvals",
  protectAdmin,
  getPendingShopApprovals
);
// get shop detail 
router.get(
  "/owners/:id",
  protectAdmin,
  getShopDetails
);


export default router;
