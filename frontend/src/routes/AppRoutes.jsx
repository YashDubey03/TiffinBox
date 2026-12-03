
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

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



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Shop Routes  */}

        {/* Shop Creation */}
        <Route path="/shop/create" element={<ShopCreate />} />

        {/* Shop Owner Panel */}
        <Route path="/owner" element={<ShopLayout />}>
          <Route
            index
            element={<Navigate to="/owner/dashboard" replace />}
          />
{/* shop Dashboard  */}
          <Route path="dashboard" element={<Dashboard />} />
{/* Shop Profile  */}
          <Route path="shop-profile" element={<ShopProfile />} />
{/* Shop categories  */}
<Route path="categories" element={<Categories />} />
{/* Shop Owner Food Items */}
<Route path="menu" element={<MenuItems />} />
{/* Shop Daily Menu  */}
<Route path="daily-menu" element={<DailyMenu />} />
{/* shop meal plan */}

<Route path="plans" element={<MealPlans />} />
{/* shop orders  */}
<Route path="orders" element={<Orders />} />

{/* Shop Subscription Management  */}

<Route path="subscriptions" element={<Subscriptions />} />
{/* Shop Customer Management  */}
<Route path="customers" element={<Customers />} />

{/* shop reviews management  */}
<Route path ="reviews" element={<Reviews />} />

{/* shop setting management  */}
<Route path="settings" element={<Settings />} />


{/* Add Food Item  */}
<Route path="menu/add" element={<AddFoodItem />} />
   </Route>







        {/* Default Route */}
        {/* <Route
          path="/"
          element={<Navigate to="/shop/create" replace />}
        /> */}

        {/* Unknown Routes */}
        {/* <Route
          path="*"
          element={<Navigate to="/shop/create" replace />}
        /> */}
      </Routes>
    </BrowserRouter>
  );
}
