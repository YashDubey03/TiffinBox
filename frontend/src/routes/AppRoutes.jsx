
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";


// ----------------------Auth Routes -------------------------------------

// login route 
import Login from "../pages/auth/Login";

// register route
import Register from "../pages/auth/Register";

import ProtectedOwnerRoute from "../components/ProtectedOwnerRoute";


// ----------------------Shop Owner Routes -------------------------------------


// Existing Shop Creation component

import ShopCreate from "../components/shop/ShopCreate";
// application status
import ApplicationStatus from "../pages/shop/ApplicationStatus";


// New Shop Owner components
import Dashboard from "../components/shop/Dashboard"; 
import ShopProfile from "../components/shop/ShopProfile";

// Shop Owner Layout
import ShopLayout from "../layouts/ShopLayout";

// Shop Owner Categories 
import Categories from "../components/shop/Categories";

// Shop Owner Food Items 
import MenuItems from "../components/shop/MenuItems";

//Shop Daily menu 
import DailyMenu from "../components/shop/DailyMenu"; 

// shop mean plan 
import MealPlans from "../components/shop/MealPlans";

// shop Order management
import Orders from "../components/shop/Orders";

// Shop Subscription management

import Subscriptions from "../components/shop/Subscriptions";

// shop subscription details 
import SubscriptionDetails from "../components/shop/SubscriptionDetails";  

// Shop Customer management
import Customers from "../components/shop/Customers";

// shop reviews management
import Reviews from "../components/shop/Reviews";

// shop settings management
import Settings from "../components/shop/Settings";

//  Add Food Item
import AddFoodItem from "../components/shop/AddFoodItem";

// earning 
import Earnings from "../pages/shop/Earnings";
// shop document resubmit 

import ShopResubmit from "../components/shop/ShopResubmit";



// ----------------------user Routes -------------------------------------


// user layout 
import CustomerLayout from "../layouts/CustomerLayout";

// user Dashboard 
import UserDashboard from "../components/customer/Dashboard";

// user Kitchen 
import Kitchens from "../components/customer/Kitchens";

// kitchen details 
import KitchenDetails from "../components/customer/KitchenDetails";

// Food Categories 
import FoodCategories from "../components/customer/FoodCategories";

// User UserFoodDetails
import UserFoodDetails from "../components/customer/UserFoodDetails";

// daily menu details
import UserDailyMenu from "../components/customer/DailyMenu";

// user cart
import UserCart from "../components/customer/UserCart";

// user setting 
import UserSettings from "../components/customer/UserSettings";

// user support routes 

import UserSupport from "../components/customer/UserSupport";

// user profile 
import UserProfile from "../components/customer/UserProfile";

// user Address 
import UserAddresses from "../components/customer/UserAddresses";

// user notifiactions 
import UserNotifications from "../components/customer/UserNotifications";

// user feedback 
import UserReviews from "../components/customer/UserReviews";

// user orders 
import UserOrders from "../components/customer/UserOrders";

// user faviorites
import UserFavourites from "../components/customer/UserFavourites";

// user plans 
import UserMealPlans from "../components/customer/UserMealPlans";

// user checkout 
import UserCheckout from "../components/customer/UserCheckout";

// suport ticket details
import SupportTickets from "../pages/admin/operations/SupportTickets";

// subscriptions
import MySubscriptions from "../components/customer/MySubscriptions";
// user payment history 
import PaymentHistory from "../components/customer/PaymentHistory";








// -------------------------SUPER ADMIN ------------------------------

import AdminLayout from "../layouts/AdminLayout";

// admin login 

import AdminLogin from "../pages/admin/auth/AdminLogin";

// protected routes 

import ProtectedAdminRoute from "./ProtectedAdminRoute";


// admin dashboard 

import AdminDashboard from "../pages/admin/Dashboard/Dashboard";


// manage users 
import ManageUsers from "../pages/admin/userManagemant/ManageUsers";

// user details

import UserDetails from "../pages/admin/userManagemant/UserDetails";

// manage owner 
import ManageOwners from "../pages/admin/userManagemant/ManageOwners";

// kitchen approval

import KitchenApprovals from "../pages/admin/userManagemant/KitchenApprovals";

// KitchenDetails 

import AdminKitchenDetails from "../components/customer/KitchenDetails";

// ManageCategories 
import ManageCategories from "../pages/admin/plateformManagement/ManageCategories";

// Manage Food Items 

import AdminManageFoodItems from "../pages/admin/plateformManagement/AdminManageFoodItems";


// order details 
import OrderDetails from "../pages/admin/operations/OrderDetails";

// all orders

import AllOrders from "../pages/admin/operations/AllOrders";

// subscriptions

import SubscriptionManagement from "../pages/admin/operations/SubscriptionManagement";

// refunds and disputes 
import RefundsDisputes from "../pages/admin/operations/RefundsDisputes";

// delivery management
import DeliveryMonitoring from "../pages/admin/operations/DeliveryMonitoring";

// reviews and complaints 
import ReviewsComplaints from "../pages/admin/operations/ReviewsComplaints"; 


// payment and transactions

import PaymentsTransactions from "../pages/admin/finance/PaymentsTransactions";

// CommissionManagement 
import CommissionManagement from "../pages/admin/finance/CommissionManagement";


// offers and coupons management
import OffersCoupons from "../pages/admin/marketing_analysis/OffersCoupons";

// report analysis
import ReportsAnalytics from "../pages/admin/marketing_analysis/ReportsAnalytics";

// notification management 

import NotificationsManagement from "../pages/admin/marketing_analysis/NotificationsManagement";

// plateform settings management
 import PlatformSettings from "../pages/admin/system/PlatformSettings";

 // admin profile
 import AdminProfile from "../pages/admin/system/AdminProfile";

// tax and invoice management
import TaxInvoices from "../pages/admin/finance/TaxInvoices";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

  {/* ---------------- SHOP CREATION ---------------- */}
<Route path="/shop/create" element={<ShopCreate />} />

{/* ---------------- APPLICATION STATUS ---------------- */}
{/* Outside ShopLayout - No dashboard sidebar */}
<Route
  path="/owner/application-status"
  element={<ApplicationStatus />}
/>

<Route
  path="owner/shop/resubmit"
  element={<ShopResubmit />}
/>

{/* ---------------- PROTECTED SHOP OWNER ROUTES ---------------- */}
<Route element={<ProtectedOwnerRoute />}>
  <Route path="/owner" element={<ShopLayout />}>

    <Route
      index
      element={<Navigate to="/owner/dashboard" replace />}
    />

    <Route path="dashboard" element={<Dashboard />} />
  <Route
  path="shop-profile/:shopId"
  element={<ShopProfile />}
/>
    <Route path="categories" element={<Categories />} />
    <Route path="menu" element={<MenuItems />} />
    <Route path="menu/add" element={<AddFoodItem />} />
    <Route path="daily-menu" element={<DailyMenu />} />
    <Route path="plans" element={<MealPlans />} />
    <Route path="orders" element={<Orders />} />
    <Route path="subscriptions" element={<Subscriptions />} />
    <Route
  path="subscriptions/:subscriptionId"
  element={<SubscriptionDetails />}
/>
    <Route path="customers" element={<Customers />} />
    <Route path="reviews" element={<Reviews />} />
    <Route path="settings" element={<Settings />} />
    <Route path="earnings" element={<Earnings />} />



  </Route>
</Route>
        {/* ---------------- CUSTOMER ROUTES ---------------- */}
        <Route path="/user" element={<CustomerLayout />}>

          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="kitchens" element={<Kitchens />} />
          <Route path="kitchens/:id" element={<KitchenDetails />} />
          <Route path="categories" element={<FoodCategories />} />
          <Route path="food/:id" element={<UserFoodDetails />} />
          <Route path="daily-menu" element={<UserDailyMenu />} />
          <Route path="cart" element={<UserCart />} />
          <Route path="checkout" element={<UserCheckout />} />
          <Route path="settings" element={<UserSettings />} />
          <Route path="support" element={<UserSupport />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="addresses" element={<UserAddresses />} />
          <Route path="notifications" element={<UserNotifications />} />
          <Route path="reviews" element={<UserReviews />} />
          <Route path="orders" element={<UserOrders />} />
          <Route path="favourites" element={<UserFavourites />} />
          <Route path="plans" element={<UserMealPlans />} />
          <Route
  path="subscriptions"
  element={<MySubscriptions />}
/>
 <Route
    path="payments"
    element={<PaymentHistory />}
  />

        </Route>


{/* --------------------------- ADMIN ROUTES----------------- */}



{/* --------------------------- ADMIN ROUTES ----------------- */}

{/* Admin Login - Public Route */}
<Route
  path="/admin/login"
  element={<AdminLogin />}
/>

{/* Protected Admin Routes */}
<Route element={<ProtectedAdminRoute />}>
  <Route path="/admin" element={<AdminLayout />}>

    <Route
      index
      element={<Navigate to="dashboard" replace />}
    />

    {/* Dashboard */}
    <Route path="dashboard" element={<AdminDashboard />} />

    {/* Manage Users */}
    <Route path="users" element={<ManageUsers />} />
    <Route path="users/:id" element={<UserDetails />} />

    {/* Manage Owners */}
    <Route path="owners" element={<ManageOwners />} />
    <Route
      path="owners/approvals"
      element={<KitchenApprovals />}
    />
    <Route
      path="owners/:id"
      element={<AdminKitchenDetails />}
    />

    {/* Manage Categories */}
    <Route path="categories" element={<ManageCategories />} />

    {/* Manage Food Items */}
    <Route
      path="food-items"
      element={<AdminManageFoodItems />}
    />

    {/* Orders */}
    <Route path="orders" element={<AllOrders />} />
    <Route path="orders/:id" element={<OrderDetails />} />

    {/* Subscriptions */}
    <Route
      path="subscriptions"
      element={<SubscriptionManagement />}
    />

    {/* Refunds */}
    <Route path="refunds" element={<RefundsDisputes />} />

    {/* Delivery */}
    <Route path="delivery" element={<DeliveryMonitoring />} />

    {/* Reviews and Complaints */}
    <Route path="reviews" element={<ReviewsComplaints />} />

    {/* Payments */}
    <Route
      path="payments"
      element={<PaymentsTransactions />}
    />

    {/* Commission */}
    <Route
      path="commissions"
      element={<CommissionManagement />}
    />

    {/* Coupons */}
    <Route path="coupons" element={<OffersCoupons />} />

    {/* Analytics */}
    <Route path="analytics" element={<ReportsAnalytics />} />

    {/* Notifications */}
    <Route
      path="notifications"
      element={<NotificationsManagement />}
    />

    {/* Settings */}
    <Route path="settings" element={<PlatformSettings />} />

    {/* Admin Profile */}
    <Route path="profile" element={<AdminProfile />} />

    {/* Taxes */}
    <Route path="taxes" element={<TaxInvoices />} />

    {/* Support */}
    <Route path="support" element={<SupportTickets />} />

  </Route>
</Route>











        {/* ---------------- AUTH ROUTES ---------------- */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ---------------- DEFAULT ROUTE ---------------- */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
