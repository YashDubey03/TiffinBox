
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";


// ----------------------Auth Routes -------------------------------------

// login route 
import Login from "../pages/auth/Login";

// register route
import Register from "../pages/auth/Register";



// ----------------------Shop Owner Routes -------------------------------------


// Existing Shop Creation component

import ShopCreate from "../components/shop/ShopCreate";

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

        {/* ---------------- SHOP OWNER ROUTES ---------------- */}
        <Route path="/owner" element={<ShopLayout />}>
          <Route
            index
            element={<Navigate to="/owner/dashboard" replace />}
          />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="shop-profile" element={<ShopProfile />} />
          <Route path="categories" element={<Categories />} />
          <Route path="menu" element={<MenuItems />} />
          <Route path="menu/add" element={<AddFoodItem />} />
          <Route path="daily-menu" element={<DailyMenu />} />
          <Route path="plans" element={<MealPlans />} />
          <Route path="orders" element={<Orders />} />
          <Route path="subscriptions" element={<Subscriptions />} />
          <Route path="customers" element={<Customers />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="settings" element={<Settings />} />
          <Route path="earnings" element={<Earnings />} />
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


{/* Admin Login - without sidebar */}
<Route path="/admin/login" element={<AdminLogin />} />


<Route path="/admin" element={<AdminLayout />}>
  <Route
    index
    element={<Navigate to="dashboard" replace />}
  />



// dashboard route for admin
<Route path="dashboard" element={<AdminDashboard />} />

// manage user 
<Route path="users" element={<ManageUsers />} />

// manage owner
<Route path="owners" element={<ManageOwners />} />

// user details

<Route path="users/:id" element={<UserDetails />} />


// kitchen approval
<Route
  path="owners/approvals"
  element={<KitchenApprovals />}
/>

// kitchin details
<Route path="owners/:id" element={<AdminKitchenDetails />} />

//  manage categories

<Route path="categories" element={<ManageCategories />} />

// admin manage food items

<Route path="food-items" element={<AdminManageFoodItems />} />

// all orders 

<Route path="orders" element={<AllOrders />} />

// order details 
<Route path="orders/:id" element={<OrderDetails />} />

// subscription management
<Route
  path="subscriptions"
  element={<SubscriptionManagement />}
/>

<Route path="refunds" element={<RefundsDisputes />} />

// delivery management 

<Route path="delivery" element={<DeliveryMonitoring />} />

// reviews and complaints
<Route path="reviews" element={<ReviewsComplaints />} />

// payments management

<Route
  path="payments"
  element={<PaymentsTransactions />}
/>


// commission management
<Route
  path="commissions"
  element={<CommissionManagement />}
/>

// offers and coupons management
<Route path="coupons" element={<OffersCoupons />} />

// report analysis
<Route path="analytics" element={<ReportsAnalytics />} />

// notification management
<Route path="notifications" element={<NotificationsManagement />} />

// platform settings management
<Route path="settings" element={<PlatformSettings />} />

// admin profile
<Route path="profile" element={<AdminProfile />} />

// tax invoices 
<Route path="taxes" element={<TaxInvoices />} />

// support tickets 
<Route path="support" element={<SupportTickets />} />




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
