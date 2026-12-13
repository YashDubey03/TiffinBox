
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  ShoppingCart,
  Heart,
  Star,
  Clock,
  ArrowRight,
  Utensils,
  ChefHat,
  CalendarDays,
  Package,
  Bell,
  UserRound,
  ChevronRight,
  Flame,
  Leaf,
  Truck,
  CreditCard,
  Headphones,
  Settings,
  LogOut,
  Menu,
  X,
  ClipboardList,
} from "lucide-react";

const categories = [
  { id: 1, name: "North Indian", emoji: "🍛" },
  { id: 2, name: "South Indian", emoji: "🥘" },
  { id: 3, name: "Thali", emoji: "🍱" },
  { id: 4, name: "Healthy Food", emoji: "🥗" },
  { id: 5, name: "Snacks", emoji: "🥪" },
  { id: 6, name: "Breakfast", emoji: "🥞" },
];

const kitchens = [
  {
    id: 1,
    name: "Maa Ka Kitchen",
    cuisine: "North Indian • Homemade",
    rating: 4.8,
    time: "25–35 min",
    price: "₹80 onwards",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700",
    badge: "Popular",
  },
  {
    id: 2,
    name: "Healthy Bites",
    cuisine: "Healthy • Diet Meals",
    rating: 4.7,
    time: "20–30 min",
    price: "₹100 onwards",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    badge: "Healthy choice",
  },
  {
    id: 3,
    name: "South Spice Kitchen",
    cuisine: "South Indian • Traditional",
    rating: 4.6,
    time: "30–40 min",
    price: "₹70 onwards",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?w=700",
    badge: "Bestseller",
  },
];

const meals = [
  {
    id: 1,
    name: "Homestyle Veg Thali",
    kitchen: "Maa Ka Kitchen",
    price: 120,
    rating: 4.8,
    time: "25 min",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
    category: "Thali",
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    kitchen: "Maa Ka Kitchen",
    price: 150,
    rating: 4.7,
    time: "30 min",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
    category: "North Indian",
  },
  {
    id: 3,
    name: "South Indian Mini Meals",
    kitchen: "South Spice Kitchen",
    price: 110,
    rating: 4.6,
    time: "25 min",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
    category: "South Indian",
  },
];

const quickLinks = [
  {
    label: "My Orders",
    description: "View and track orders",
    icon: Package,
    path: "/user/orders",
    color: "bg-blue-50 text-blue-700",
  },
  {
    label: "Subscriptions",
    description: "Manage meal plans",
    icon: CalendarDays,
    path: "/user/subscriptions",
    color: "bg-purple-50 text-purple-700",
  },
  {
    label: "Favourites",
    description: "Your saved kitchens",
    icon: Heart,
    path: "/user/favourites",
    color: "bg-rose-50 text-rose-600",
  },
  {
    label: "Notifications",
    description: "Your latest updates",
    icon: Bell,
    path: "/user/notifications",
    color: "bg-amber-50 text-amber-700",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tiffinbox_user")) || {};
    } catch {
      return {};
    }
  });

  const customerName = user.name?.split(" ")[0] || "there";

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/user/search?q=${encodeURIComponent(search)}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("tiffinbox_logged_in");
    localStorage.removeItem("tiffinbox_user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">
      {/* Top Navigation */}
      {/* <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[76px] flex items-center justify-between gap-4">
            <Link to="/user/dashboard" className="flex items-center gap-2 shrink-0">
              <div className="bg-green-800 text-white p-2.5 rounded-xl">
                <Utensils size={23} />
              </div>
              <span className="text-2xl font-bold text-green-900">
                TiffinBox
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
              <Link to="/user/dashboard" className="text-green-800">
                Home
              </Link>
              <Link to="/user/kitchens" className="text-gray-600 hover:text-green-800">
                Kitchens
              </Link>
              <Link to="/user/categories" className="text-gray-600 hover:text-green-800">
                Categories
              </Link>
              <Link to="/user/daily-menu" className="text-gray-600 hover:text-green-800">
                Daily Menu
              </Link>
              <Link to="/user/plans" className="text-gray-600 hover:text-green-800">
                Meal Plans
              </Link>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/user/cart"
                className="relative p-2.5 rounded-xl bg-gray-50 hover:bg-green-50"
                aria-label="Cart"
              >
                <ShoppingCart size={21} />
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  0
                </span>
              </Link>

              <Link
                to="/user/notifications"
                className="hidden sm:block p-2.5 rounded-xl bg-gray-50 hover:bg-green-50"
                aria-label="Notifications"
              >
                <Bell size={20} />
              </Link>

              <Link
                to="/user/profile"
                className="hidden sm:flex items-center gap-2"
              >
                <div className="w-9 h-9 rounded-full bg-green-100 text-green-800 flex items-center justify-center font-bold">
                  {customerName.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-semibold">{customerName}</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenu(!mobileMenu)}
                className="lg:hidden p-2"
                aria-label="Toggle navigation"
              >
                {mobileMenu ? <X size={23} /> : <Menu size={23} />}
              </button>
            </div>
          </div>

          {mobileMenu && (
            <div className="lg:hidden border-t border-gray-100 py-4 grid grid-cols-2 gap-4 text-sm font-medium">
              <Link onClick={() => setMobileMenu(false)} to="/user/kitchens">Explore Kitchens</Link>
              <Link onClick={() => setMobileMenu(false)} to="/user/categories">Categories</Link>
              <Link onClick={() => setMobileMenu(false)} to="/user/daily-menu">Daily Menu</Link>
              <Link onClick={() => setMobileMenu(false)} to="/user/plans">Meal Plans</Link>
              <Link onClick={() => setMobileMenu(false)} to="/user/orders">My Orders</Link>
              <Link onClick={() => setMobileMenu(false)} to="/user/profile">My Profile</Link>
              <Link onClick={() => setMobileMenu(false)} to="/user/addresses">My Addresses</Link>
              <Link onClick={() => setMobileMenu(false)} to="/user/settings">Settings</Link>
            </div>
          )}
        </div>
      </header> */}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Welcome Section */}
        <section className="grid lg:grid-cols-[1fr_300px] gap-5">
          <div className="bg-green-900 rounded-3xl p-7 sm:p-10 text-white relative overflow-hidden">
            <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full border-[35px] border-white/10" />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-green-100 bg-white/10 px-3 py-1.5 rounded-full text-xs font-semibold">
                <Leaf size={14} />
                Homemade food, delivered fresh
              </span>

              <h1 className="text-3xl sm:text-4xl font-bold leading-tight mt-5">
                Good food, good mood.
                <br />
                Welcome back, {customerName}!
              </h1>

              <p className="text-green-100 mt-3 leading-7 max-w-lg">
                Discover local cloud kitchens and enjoy fresh meals
                prepared just the way you like them.
              </p>

              <form
                onSubmit={handleSearch}
                className="mt-7 bg-white rounded-xl p-2 flex items-center gap-2 max-w-xl"
              >
                <Search size={20} className="text-gray-400 ml-2 shrink-0" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search meals, kitchens or cuisines..."
                  className="flex-1 min-w-0 outline-none text-gray-800 text-sm px-1 py-2"
                />
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold"
                >
                  Search
                </button>
              </form>

              <div className="flex items-center gap-2 mt-5 text-sm text-green-100">
                <MapPin size={17} />
                <span>Delivering to your location</span>
                <Link to="/user/addresses" className="underline text-white font-semibold">
                  Change
                </Link>
              </div>
            </div>
          </div>

          {/* Daily Menu Promo */}
          <div className="rounded-3xl overflow-hidden relative min-h-[230px] lg:min-h-0">
            <img
              src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800"
              alt="Indian homemade meal"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-green-200">
                Freshly prepared
              </span>
              <h2 className="text-2xl font-bold mt-2">
                Today's Daily Menu
              </h2>
              <p className="text-sm text-white/80 mt-1">
                See what's cooking today.
              </p>
              <Link
                to="/user/daily-menu"
                className="inline-flex items-center gap-2 bg-white text-green-900 px-4 py-2.5 rounded-xl text-sm font-bold mt-4"
              >
                View Menu <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Quick Access */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Your Quick Access</h2>
            <Link to="/user/profile" className="text-sm text-green-800 font-semibold">
              My Account <ArrowRight size={15} className="inline ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 hover:shadow-md hover:-translate-y-0.5 transition"
                >
                  <div className={`${item.color} w-11 h-11 rounded-xl flex items-center justify-center`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="font-bold mt-4">{item.label}</h3>
                  <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Categories */}
        <section className="mt-12">
          <div className="flex justify-between items-end mb-5">
            <div>
              <p className="text-green-700 text-xs font-bold tracking-wider">
                FIND YOUR FAVOURITE
              </p>
              <h2 className="text-2xl font-bold mt-1">Browse Categories</h2>
            </div>
            <Link
              to="/user/categories"
              className="text-sm text-green-800 font-semibold flex items-center gap-1"
            >
              All Categories <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/user/categories?category=${encodeURIComponent(category.name)}`}
                className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col items-center gap-2 hover:border-green-400 hover:shadow-sm transition"
              >
                <span className="text-3xl">{category.emoji}</span>
                <span className="text-xs sm:text-sm font-semibold text-center">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Kitchens */}
        <section className="mt-12">
          <div className="flex justify-between items-end mb-5">
            <div>
              <p className="text-green-700 text-xs font-bold tracking-wider">
                LOCAL FAVOURITES
              </p>
              <h2 className="text-2xl font-bold mt-1">
                Explore Cloud Kitchens
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Find kitchens serving fresh food around you.
              </p>
            </div>
            <Link
              to="/user/kitchens"
              className="text-sm text-green-800 font-semibold flex items-center gap-1"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {kitchens.map((kitchen) => (
              <Link
                key={kitchen.id}
                to={`/user/kitchens/${kitchen.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={kitchen.image}
                    alt={kitchen.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white text-green-800 text-xs font-bold px-3 py-1.5 rounded-full">
                    {kitchen.badge}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-white text-gray-800 text-xs font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1">
                    <Star size={13} fill="#f59e0b" className="text-amber-500" />
                    {kitchen.rating}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-lg">{kitchen.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{kitchen.cuisine}</p>

                  <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100 text-sm">
                    <span className="flex items-center gap-1 text-gray-500">
                      <Clock size={15} /> {kitchen.time}
                    </span>
                    <span className="font-semibold text-gray-800">
                      {kitchen.price}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Today's Food */}
        <section className="mt-12">
          <div className="flex justify-between items-end mb-5">
            <div>
              <p className="text-green-700 text-xs font-bold tracking-wider">
                MADE FRESH TODAY
              </p>
              <h2 className="text-2xl font-bold mt-1">Popular Meals</h2>
            </div>
            <Link
              to="/user/search"
              className="text-sm text-green-800 font-semibold flex items-center gap-1"
            >
              Explore Food <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {meals.map((meal) => (
              <div
                key={meal.id}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition"
              >
                <Link to={`/user/food/${meal.id}`} className="block relative">
                  <img
                    src={meal.image}
                    alt={meal.name}
                    className="w-full h-48 object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-white text-green-800 px-3 py-1 rounded-full text-xs font-bold">
                    {meal.category}
                  </span>
                </Link>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/user/food/${meal.id}`}>
                        <h3 className="font-bold text-lg hover:text-green-800">
                          {meal.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-gray-500 mt-1">{meal.kitchen}</p>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      <Star size={14} fill="#f59e0b" className="text-amber-500" />
                      {meal.rating}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                    <span className="text-xl font-bold">₹{meal.price}</span>
                    <Link
                      to={`/user/food/${meal.id}`}
                      className="bg-green-800 hover:bg-green-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Meal Plan Banner */}
        <section className="mt-12 bg-[#fff4e8] border border-orange-100 rounded-3xl p-7 sm:p-9 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <span className="text-orange-700 text-xs font-bold tracking-wider">
              EAT WELL EVERY DAY
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              Your daily meals, sorted.
            </h2>
            <p className="text-gray-600 mt-2 max-w-xl leading-6">
              Explore daily and monthly meal plans from local kitchens.
              Choose a plan that fits your routine and budget.
            </p>
            <Link
              to="/user/plans"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-xl text-sm font-bold mt-5"
            >
              Explore Meal Plans <ArrowRight size={17} />
            </Link>
          </div>

          <div className="hidden md:flex items-center justify-center bg-orange-100 w-28 h-28 rounded-full text-orange-700">
            <CalendarDays size={54} />
          </div>
        </section>

        {/* Order and Subscription Overview */}
        <section className="grid lg:grid-cols-2 gap-5 mt-12">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 text-blue-700 p-3 rounded-xl">
                  <Package size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Your Orders</h3>
                  <p className="text-xs text-gray-500">Order history and tracking</p>
                </div>
              </div>
              <Link to="/user/orders" className="text-green-800">
                <ChevronRight size={22} />
              </Link>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 mt-5 text-center">
              <ClipboardList size={28} className="mx-auto text-gray-400" />
              <p className="font-semibold mt-2">No recent orders yet</p>
              <p className="text-xs text-gray-500 mt-1">
                Your orders will appear here after checkout.
              </p>
              <Link
                to="/user/kitchens"
                className="inline-block text-sm font-semibold text-green-800 mt-3"
              >
                Find something delicious
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-purple-50 text-purple-700 p-3 rounded-xl">
                  <CalendarDays size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Your Subscriptions</h3>
                  <p className="text-xs text-gray-500">Manage recurring meals</p>
                </div>
              </div>
              <Link to="/user/subscriptions" className="text-green-800">
                <ChevronRight size={22} />
              </Link>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 mt-5 text-center">
              <CalendarDays size={28} className="mx-auto text-gray-400" />
              <p className="font-semibold mt-2">No active subscription</p>
              <p className="text-xs text-gray-500 mt-1">
                Subscribe to a meal plan for convenient everyday meals.
              </p>
              <Link
                to="/user/plans"
                className="inline-block text-sm font-semibold text-green-800 mt-3"
              >
                Browse meal plans
              </Link>
            </div>
          </div>
        </section>

        {/* Account Shortcuts */}
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">Manage Your Account</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: "Profile", icon: UserRound, path: "/user/profile" },
              { label: "Addresses", icon: MapPin, path: "/user/addresses" },
              { label: "Payments", icon: CreditCard, path: "/user/payments" },
              { label: "Reviews", icon: Star, path: "/user/reviews" },
              { label: "Support", icon: Headphones, path: "/user/support" },
              { label: "Settings", icon: Settings, path: "/user/settings" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-green-300 hover:shadow-sm transition"
                >
                  <Icon size={22} className="text-green-800" />
                  <span className="text-sm font-semibold">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link to="/user/dashboard" className="flex items-center gap-2">
              <div className="bg-green-800 text-white p-2 rounded-lg">
                <Utensils size={18} />
              </div>
              <span className="font-bold text-green-900 text-lg">TiffinBox</span>
            </Link>

            <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-500">
              <Link to="/user/support" className="hover:text-green-800">Help & Support</Link>
              <Link to="/user/settings" className="hover:text-green-800">Settings</Link>
              <Link to="/user/profile" className="hover:text-green-800">My Account</Link>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-red-600 font-semibold"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            © {new Date().getFullYear()} TiffinBox. Homemade happiness, delivered fresh.
          </p>
        </div>
      </footer>
    </div>
  );
}