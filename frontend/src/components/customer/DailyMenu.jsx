import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  Flame,
  LoaderCircle,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Utensils,
  X,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/user/daily-menu";

const mealCategories = [
  { name: "All Meals", icon: Utensils },
  { name: "Lunch", icon: Flame },
  { name: "Dinner", icon: ShoppingBag },
];

function getDate(offset) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);

  return date;
}

function getDateLabel(offset) {
  const date = getDate(offset);

  if (offset === 0) return "Today";
  if (offset === 1) return "Tomorrow";

  return date.toLocaleDateString("en-IN", {
    weekday: "short",
  });
}

function getFullDate(offset) {
  return getDate(offset).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

function getFormattedDate(offset) {
  const date = getDate(offset);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem("tiffinbox_cart")) || [];
    return Array.isArray(cart) ? cart : [];
  } catch (error) {
    console.error("Unable to read cart:", error);
    return [];
  }
}

function getCartCount() {
  return getCart().reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );
}

function normalizeDishes(dishes) {
  if (!Array.isArray(dishes)) return [];

  return dishes.map((dish) => {
    if (typeof dish === "string") return dish;
    return dish?.name || "";
  }).filter(Boolean);
}

export default function UserDailyMenu() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All Meals");
  const [searchTerm, setSearchTerm] = useState("");

  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cartCount, setCartCount] = useState(getCartCount);
  const [addedItem, setAddedItem] = useState("");

  // -----------------------------------------
  // FETCH DAILY MENUS FROM BACKEND
  // -----------------------------------------

  const fetchDailyMenu = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");

      const selectedDate = getFormattedDate(selectedDay);

      const response = await fetch(
        `${API_URL}?date=${encodeURIComponent(selectedDate)}`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          signal,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to fetch daily menu."
        );
      }

      const formattedData = (result.data || []).map((menu) => ({
        ...menu,
        id: String(menu.id || menu._id || menu.menuId),
        menuId: String(menu.menuId || menu.id || menu._id),
        kitchenId: String(menu.kitchenId || ""),
        kitchenName: menu.kitchenName || "Cloud Kitchen",
        name: menu.name || menu.menuName || "Daily Menu",
        description: menu.description || "",
        dishes: normalizeDishes(menu.dishes),
        price: Number(menu.price || 0),
        category:
          menu.category ||
          (menu.mealType === "lunch" ? "Lunch" : "Dinner"),
        mealType: menu.mealType || "",
        date: menu.date || selectedDate,
        image: menu.image?.url || menu.image || "",
      }));

      setMenuItems(formattedData);
    } catch (err) {
      if (err.name === "AbortError") return;

      console.error("Daily Menu API Error:", err);
      setError(err.message || "Something went wrong.");
      setMenuItems([]);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [selectedDay]);

  useEffect(() => {
    const controller = new AbortController();

    fetchDailyMenu(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchDailyMenu]);

  // -----------------------------------------
  // FILTER MENUS
  // -----------------------------------------

  const filteredItems = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All Meals" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase() ||
        item.mealType.toLowerCase() === selectedCategory.toLowerCase();

      const searchableText = [
        item.name,
        item.kitchenName,
        item.description,
        ...item.dishes,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !search || searchableText.includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [menuItems, selectedCategory, searchTerm]);

  // -----------------------------------------
  // ADD DAILY MENU TO CART
  // -----------------------------------------

  const addToCart = (menu) => {
    try {
      if (!menu.id || !menu.kitchenId) {
        alert("Menu information is incomplete. Please try again.");
        return;
      }

      const cart = getCart();

      const menuId = String(menu.menuId || menu.id);

      // Identify daily-menu entries separately from normal food items.
      const existingItem = cart.find(
        (item) =>
          item.itemType === "daily-menu" &&
          String(item.menuId || item.id) === menuId
      );

      let updatedCart;

      if (existingItem) {
        updatedCart = cart.map((item) =>
          item.itemType === "daily-menu" &&
          String(item.menuId || item.id) === menuId
            ? {
                ...item,
                quantity: Number(item.quantity || 0) + 1,
              }
            : item
        );
      } else {
        updatedCart = [
          ...cart,
          {
            id: menuId,
            menuId,
            itemType: "daily-menu",
            name: menu.name,
            description: menu.description,
            dishes: menu.dishes,
            price: menu.price,
            image: menu.image || "",
            quantity: 1,
            kitchenId: menu.kitchenId,
            kitchenName: menu.kitchenName,
            mealType: menu.mealType,
            date: menu.date,
          },
        ];
      }

      localStorage.setItem(
        "tiffinbox_cart",
        JSON.stringify(updatedCart)
      );

      setCartCount(
        updatedCart.reduce(
          (total, item) => total + Number(item.quantity || 0),
          0
        )
      );

      setAddedItem(menu.id);

      setTimeout(() => {
        setAddedItem("");
      }, 1500);
    } catch (error) {
      console.error("Unable to update cart:", error);
      alert("Unable to add this menu to cart.");
    }
  };

  // -----------------------------------------
  // RESET FILTERS
  // -----------------------------------------

  const resetFilters = () => {
    setSelectedCategory("All Meals");
    setSearchTerm("");
  };

  // -----------------------------------------
  // UI
  // -----------------------------------------

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Breadcrumb */}

        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link
            to="/user/dashboard"
            className="hover:text-green-700"
          >
            Home
          </Link>

          <ChevronRight size={15} />

          <span className="font-semibold text-green-700">
            Daily Menu
          </span>
        </div>

        {/* Hero */}

        <section className="relative overflow-hidden rounded-3xl bg-green-800 px-6 py-10 text-white sm:px-10 lg:py-14">

          <div className="relative z-10 max-w-2xl">

            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
              <CalendarDays size={16} />
              Freshly prepared every day
            </span>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              Today's Menu,
              <br />
              Made with Love.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-green-100 sm:text-base">
              Discover fresh homemade meals from cloud kitchens
              around you. Choose your favourites and get them
              delivered to your doorstep.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <Link
                to="/user/kitchens"
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-green-800 transition hover:bg-green-50"
              >
                Explore Kitchens
              </Link>

              <Link
                to="/user/plans"
                className="rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                View Meal Plans
              </Link>

            </div>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full bg-green-600/50 blur-2xl" />

          <div className="pointer-events-none absolute -bottom-32 right-32 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />

        </section>

        {/* Date Selector */}

        <section className="mt-9">

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Choose Your Day
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Browse meals available on different days.
              </p>
            </div>

            <span className="flex items-center gap-2 text-sm font-medium text-green-700">
              <CalendarDays size={17} />
              Menu schedule
            </span>

          </div>

          <div className="grid grid-cols-3 gap-3">

            {[0, 1, 2].map((day) => (

              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`rounded-2xl border p-4 text-left transition ${
                  selectedDay === day
                    ? "border-green-600 bg-green-50 shadow-sm"
                    : "border-gray-200 bg-white hover:border-green-300"
                }`}
              >

                <p
                  className={`text-sm font-semibold ${
                    selectedDay === day
                      ? "text-green-700"
                      : "text-gray-500"
                  }`}
                >
                  {getDateLabel(day)}
                </p>

                <p className="mt-1 text-lg font-extrabold text-gray-900">
                  {getFullDate(day)}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {day === 0
                    ? "Today's menu"
                    : day === 1
                      ? "Plan for tomorrow"
                      : "Upcoming menu"}
                </p>

                {selectedDay === day && (
                  <div className="mt-3 flex items-center gap-1 text-xs font-bold text-green-700">
                    <Check size={14} />
                    Selected
                  </div>
                )}

              </button>

            ))}

          </div>
        </section>

        {/* Category Filters */}

        <section className="mt-9">

          <div>
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Explore the Menu
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Find something delicious for your next meal.
            </p>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2">

            {mealCategories.map(({ name, icon: Icon }) => (

              <button
                key={name}
                onClick={() => setSelectedCategory(name)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                  selectedCategory === name
                    ? "bg-green-700 text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:text-green-700"
                }`}
              >
                <Icon size={17} />
                {name}
              </button>

            ))}

          </div>
        </section>

        {/* Search and Filters */}

        <section className="mt-5 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">

          <div className="relative flex-1">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search meals, kitchens or dishes..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

          </div>

          <div className="flex flex-wrap items-center gap-2">

            <Link
              to="/user/cart"
              className="relative flex items-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white hover:bg-green-800"
            >
              <ShoppingBag size={17} />
              Cart

              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-green-800">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={resetFilters}
              className="flex items-center gap-1 rounded-xl px-3 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-100"
            >
              <X size={15} />
              Clear
            </button>

          </div>
        </section>

        {/* Food Cards */}

        <section className="mt-7">

          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">

            <div>
              <p className="text-sm font-medium text-green-700">
                {getDateLabel(selectedDay)} · {getFullDate(selectedDay)}
              </p>

              <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
                {selectedCategory === "All Meals"
                  ? "Available Meals"
                  : selectedCategory}
              </h2>
            </div>

            {!loading && !error && (
              <p className="text-sm text-gray-500">
                {filteredItems.length} meals found
              </p>
            )}

          </div>

          {/* Loading */}

          {loading && (

            <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white py-16">

              <LoaderCircle
                size={38}
                className="animate-spin text-green-700"
              />

              <p className="mt-4 text-sm font-medium text-gray-600">
                Loading available menus...
              </p>

            </div>

          )}

          {/* API Error */}

          {!loading && error && (

            <div className="rounded-2xl border border-red-100 bg-white px-5 py-14 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <RefreshCw size={27} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                Unable to load menus
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {error}
              </p>

              <button
                onClick={() => fetchDailyMenu()}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
              >
                <RefreshCw size={16} />
                Try Again
              </button>

            </div>

          )}

          {/* Menu Cards */}

          {!loading && !error && filteredItems.length > 0 && (

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {filteredItems.map((menu) => (

                <article
                  key={menu.id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  {/* Image */}

                  <div className="relative h-52 overflow-hidden bg-gradient-to-br from-green-100 to-lime-50">

                    {menu.image ? (

                      <img
                        src={menu.image}
                        alt={menu.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />

                    ) : (

                      <div className="flex h-full w-full flex-col items-center justify-center text-green-700">
                        <Utensils size={45} />
                        <span className="mt-3 text-sm font-semibold">
                          Daily Menu
                        </span>
                      </div>

                    )}

                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-green-800 shadow-sm">
                      {menu.category}
                    </span>

                    <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-gray-800 shadow-sm">
                      <Clock size={13} />
                      {menu.mealType === "lunch" ? "Lunch" : "Dinner"}
                    </span>

                  </div>

                  {/* Menu Details */}

                  <div className="p-5">

                    <div>

                      <h3 className="text-lg font-bold text-gray-900">
                        {menu.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                        {menu.description || "Freshly prepared homemade meal."}
                      </p>

                    </div>

                    {/* Dishes */}

                    {menu.dishes.length > 0 && (

                      <div className="mt-4 rounded-xl bg-green-50 p-3">

                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-green-800">
                          What's included
                        </p>

                        <ul className="space-y-1">

                          {menu.dishes.slice(0, 4).map((dish, index) => (

                            <li
                              key={`${menu.id}-${index}`}
                              className="flex items-start gap-2 text-xs text-gray-600"
                            >
                              <Check
                                size={13}
                                className="mt-0.5 shrink-0 text-green-700"
                              />

                              <span>{dish}</span>
                            </li>

                          ))}

                          {menu.dishes.length > 4 && (
                            <li className="pl-5 text-xs font-semibold text-green-700">
                              +{menu.dishes.length - 4} more items
                            </li>
                          )}

                        </ul>

                      </div>

                    )}

                    {/* Kitchen Link */}

                    <Link
                      to={`/user/kitchens/${menu.kitchenId}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-900"
                    >
                      <MapPin size={14} />
                      {menu.kitchenName}
                    </Link>

                    {/* Price and Add Button */}

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">

                      <div>

                        <p className="text-xl font-extrabold text-gray-900">
                          ₹{menu.price}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {menu.mealType === "lunch"
                            ? "Lunch menu"
                            : "Dinner menu"}
                        </p>

                      </div>

                      <button
                        onClick={() => addToCart(menu)}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                          addedItem === menu.id
                            ? "bg-green-100 text-green-800"
                            : "bg-green-700 text-white hover:bg-green-800"
                        }`}
                      >

                        {addedItem === menu.id ? (
                          <>
                            <Check size={16} />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus size={17} />
                            Add
                          </>
                        )}

                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          )}

          {/* Empty State */}

          {!loading && !error && filteredItems.length === 0 && (

            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                <Utensils size={28} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                No meals found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                No menus are available for this date or your selected filters.
              </p>

              <button
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
              >
                Reset Filters
              </button>

            </div>

          )}

        </section>

        {/* Meal Plan Banner */}

        <section className="mt-12 overflow-hidden rounded-3xl bg-[#e9f5e9] p-6 sm:p-9">

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">

            <div className="max-w-xl">

              <span className="text-sm font-bold uppercase tracking-wider text-green-700">
                Save more with subscriptions
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Your everyday meals, sorted.
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                Choose a weekly or monthly meal plan and enjoy
                convenient homemade food without placing an order
                every day.
              </p>

            </div>

            <Link
              to="/user/plans"
              className="flex shrink-0 items-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
            >
              Explore Meal Plans
              <ArrowRight size={17} />
            </Link>

          </div>

        </section>

      </main>

      {/* Footer */}

      <footer className="mt-14 border-t border-gray-200 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-7 text-sm text-gray-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">

          <p>
            © {new Date().getFullYear()} TiffinBox. Made for everyday
            homemade meals.
          </p>

          <div className="flex flex-wrap gap-5">

            <Link
              to="/user/support"
              className="hover:text-green-700"
            >
              Help & Support
            </Link>

            <Link
              to="/user/orders"
              className="hover:text-green-700"
            >
              My Orders
            </Link>

            <Link
              to="/user/profile"
              className="hover:text-green-700"
            >
              My Profile
            </Link>

          </div>

        </div>

      </footer>

    </div>
  );
}