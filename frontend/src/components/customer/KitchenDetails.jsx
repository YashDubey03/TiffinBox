
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bike,
  Check,
  ChefHat,
  Clock3,
  Heart,
  MapPin,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Utensils,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

// ======================================================
// FALLBACK IMAGE
// ======================================================

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200";

// ======================================================
// CART HELPERS
// ======================================================

function getSavedCart() {
  try {
    return JSON.parse(localStorage.getItem("tiffinbox_cart") || "[]");
  } catch {
    return [];
  }
}

// ======================================================
// COMPONENT
// ======================================================

export default function KitchenDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // --------------------------------------------------
  // STATES
  // --------------------------------------------------

  const [kitchen, setKitchen] = useState(null);
  const [categories, setCategories] = useState([]);
  const [menu, setMenu] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const [cart, setCart] = useState(getSavedCart);
  const [favourite, setFavourite] = useState(false);
  const [notification, setNotification] = useState("");

  // --------------------------------------------------
  // FETCH KITCHEN DETAILS
  // --------------------------------------------------

  const fetchKitchenDetails = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Fetching kitchen details...");
      console.log("Kitchen ID:", id);

      if (!id) {
        throw new Error("Kitchen ID is missing from the URL.");
      }

      const response = await axiosInstance.get(
        `/user/kitchens/${id}`
      );

      console.log("Kitchen Details API Response:", response.data);

      if (!response.data.success) {
        throw new Error(
          response.data.message || "Unable to fetch kitchen details."
        );
      }

      const kitchenData = response.data.kitchen;
      const categoryData = response.data.categories || [];
      const menuData = response.data.menu || [];

      if (!kitchenData) {
        throw new Error("Kitchen information was not returned.");
      }

      // Normalize kitchen information
      setKitchen({
        ...kitchenData,

        id: kitchenData.id || kitchenData._id,

        name: kitchenData.name || kitchenData.shopName || "Kitchen",

        description: kitchenData.description || "",

        cuisine: Array.isArray(kitchenData.cuisine)
          ? kitchenData.cuisine
          : [],

        image: kitchenData.image || FALLBACK_IMAGE,

        banner:
          kitchenData.banner ||
          kitchenData.image ||
          FALLBACK_IMAGE,

        address: [
          kitchenData.address,
          kitchenData.city,
          kitchenData.state,
          kitchenData.pincode,
        ]
          .filter(Boolean)
          .join(", "),

        openingTime: kitchenData.openingTime || "",
        closingTime: kitchenData.closingTime || "",

        startingPrice: kitchenData.startingPrice ?? 0,

        rating: kitchenData.rating ?? 0,

        reviews:
          kitchenData.reviews ??
          kitchenData.totalReviews ??
          0,

        featured:
          kitchenData.featured ??
          kitchenData.isFeatured ??
          false,

        veg:
          kitchenData.veg ??
          kitchenData.isVeg ??
          false,

        acceptingOrders: kitchenData.acceptingOrders ?? true,

        deliveryTime: kitchenData.deliveryTime ?? null,
        deliveryFee: kitchenData.deliveryFee ?? null,
        distance: kitchenData.distance ?? null,
      });

      // Normalize categories
      setCategories(categoryData);

      // Normalize food menu
      const formattedMenu = menuData.map((food) => ({
        ...food,

        id: food.id || food._id,

        name: food.name || "Food Item",

        category: food.category || "Other",

        price: Number(food.price) || 0,

        description: food.description || "",

        image: food.image || FALLBACK_IMAGE,

        foodType: food.foodType || "veg",

        veg: food.veg ?? food.foodType === "veg",

        available: food.available ?? true,
      }));

      setMenu(formattedMenu);

      console.log("Kitchen loaded:", kitchenData);
      console.log("Categories loaded:", categoryData);
      console.log("Food menu loaded:", formattedMenu);
    } catch (err) {
      console.error("Kitchen Details Error:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Something went wrong while loading this kitchen.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // FETCH WHEN ID CHANGES
  // --------------------------------------------------

  useEffect(() => {
    fetchKitchenDetails();
  }, [id]);

  // --------------------------------------------------
  // SAVE CART
  // --------------------------------------------------

  useEffect(() => {
    localStorage.setItem(
      "tiffinbox_cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  // --------------------------------------------------
  // NOTIFICATION
  // --------------------------------------------------

  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {
      setNotification("");
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [notification]);

  const showNotification = (message) => {
    setNotification(message);
  };

  // --------------------------------------------------
  // MENU CATEGORIES
  // --------------------------------------------------

  const menuCategories = useMemo(() => {
    return [
      "All",
      ...new Set(
        menu.map((item) => item.category).filter(Boolean)
      ),
    ];
  }, [menu]);

  // --------------------------------------------------
  // FILTER FOOD MENU
  // --------------------------------------------------

  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      const matchesCategory =
        activeCategory === "All" ||
        item.category === activeCategory;

      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        item.name.toLowerCase().includes(searchText) ||
        item.description.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [menu, activeCategory, search]);

  // --------------------------------------------------
  // CART CALCULATIONS
  // --------------------------------------------------

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // --------------------------------------------------
  // GET FOOD QUANTITY
  // --------------------------------------------------

  const getQuantity = (foodId) => {
    return (
      cart.find(
        (item) =>
          String(item.id) === String(foodId) &&
          String(item.kitchenId) === String(kitchen?.id)
      )?.quantity || 0
    );
  };

  // --------------------------------------------------
  // ADD TO CART
  // --------------------------------------------------

  const addToCart = (food) => {
    if (!kitchen) return;

    if (!kitchen.acceptingOrders) {
      showNotification("This kitchen is not accepting orders.");
      return;
    }

    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) =>
          String(item.id) === String(food.id) &&
          String(item.kitchenId) === String(kitchen.id)
      );

      if (existingItem) {
        return previousCart.map((item) =>
          String(item.id) === String(food.id) &&
          String(item.kitchenId) === String(kitchen.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        {
          id: food.id,
          name: food.name,
          price: food.price,
          image: food.image,
          quantity: 1,
          kitchenId: kitchen.id,
          kitchenName: kitchen.name,
        },
      ];
    });

    showNotification(`${food.name} added to cart`);
  };

  // --------------------------------------------------
  // CHANGE CART QUANTITY
  // --------------------------------------------------

  const changeQuantity = (foodId, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) => {
          if (
            String(item.id) === String(foodId) &&
            String(item.kitchenId) === String(kitchen.id)
          ) {
            return {
              ...item,
              quantity: item.quantity + amount,
            };
          }

          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // --------------------------------------------------
  // LOADING SCREEN
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7faf7]">
        <LoaderCircle
          size={45}
          className="animate-spin text-green-700"
        />

        <h2 className="mt-5 text-xl font-bold text-gray-800">
          Loading kitchen...
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Fetching kitchen details and menu.
        </p>
      </div>
    );
  }

  // --------------------------------------------------
  // ERROR SCREEN
  // --------------------------------------------------

  if (error || !kitchen) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7faf7] px-5 text-center">
        <div className="mb-5 rounded-full bg-red-100 p-5 text-red-600">
          <AlertCircle size={42} />
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          {error.toLowerCase().includes("not found")
            ? "Kitchen not found"
            : "Unable to load kitchen"}
        </h1>

        <p className="mt-2 max-w-md text-gray-500">
          {error ||
            "This kitchen may have been removed or the link is incorrect."}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={fetchKitchenDetails}
            className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
          >
            <RefreshCw size={17} />
            Try Again
          </button>

          <Link
            to="/user/kitchens"
            className="rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Explore Kitchens
          </Link>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // OPENING HOURS DISPLAY
  // --------------------------------------------------

  const openingHours =
    kitchen.openingTime && kitchen.closingTime
      ? `${kitchen.openingTime} – ${kitchen.closingTime}`
      : "Not specified";

  // --------------------------------------------------
  // MAIN UI
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-[#f8faf8] text-gray-800">

      {/* NAVBAR */}

      <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

          <Link
            to="/user/dashboard"
            className="flex items-center gap-2"
          >
            <div className="rounded-xl bg-green-700 p-2 text-white">
              <Utensils size={21} />
            </div>

            <span className="text-xl font-extrabold tracking-tight text-green-800">
              TiffinBox
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
            <Link to="/user/dashboard" className="hover:text-green-700">
              Home
            </Link>

            <Link to="/user/kitchens" className="text-green-700">
              Kitchens
            </Link>

            <Link to="/user/categories" className="hover:text-green-700">
              Categories
            </Link>

            <Link to="/user/daily-menu" className="hover:text-green-700">
              Daily Menu
            </Link>

            <Link to="/user/plans" className="hover:text-green-700">
              Meal Plans
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/user/cart"
              className="relative rounded-xl border border-gray-200 p-2.5 text-gray-700 hover:bg-green-50"
            >
              <ShoppingCart size={20} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-700 px-1 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to="/user/profile"
              className="hidden rounded-full bg-green-100 px-3 py-2 text-sm font-semibold text-green-800 sm:block"
            >
              My Account
            </Link>
          </div>
        </div>
      </nav>

      {/* NOTIFICATION */}

      {notification && (
        <div className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          <Check size={18} className="text-green-400" />
          {notification}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* BREADCRUMB */}

        <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link to="/user/dashboard" className="hover:text-green-700">
            Home
          </Link>

          <span>/</span>

          <Link to="/user/kitchens" className="hover:text-green-700">
            Kitchens
          </Link>

          <span>/</span>

          <span className="font-semibold text-gray-800">
            {kitchen.name}
          </span>
        </div>

        {/* KITCHEN BANNER */}

        <section className="overflow-hidden rounded-3xl bg-white shadow-sm">

          <div className="relative h-64 sm:h-80">
            <img
              src={kitchen.banner}
              alt={kitchen.name}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            <button
              onClick={() => navigate("/user/kitchens")}
              className="absolute left-5 top-5 flex items-center gap-2 rounded-xl bg-white/95 px-4 py-2.5 text-sm font-semibold text-gray-800 shadow hover:bg-white"
            >
              <ArrowLeft size={17} />
              Back to kitchens
            </button>

            <button
              onClick={() => setFavourite(!favourite)}
              className="absolute right-5 top-5 rounded-xl bg-white/95 p-3 text-gray-700 shadow hover:text-red-500"
              aria-label="Toggle favourite"
            >
              <Heart
                size={21}
                className={favourite ? "fill-red-500 text-red-500" : ""}
              />
            </button>

            <div className="absolute bottom-6 left-6 right-6 text-white sm:bottom-8 sm:left-9">

              <div className="mb-3 flex flex-wrap gap-2">

                {kitchen.featured && (
                  <span className="rounded-full bg-green-500 px-3 py-1 text-xs font-bold">
                    FEATURED KITCHEN
                  </span>
                )}

                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {kitchen.veg ? "100% Vegetarian" : "Veg & Non-Veg"}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    kitchen.acceptingOrders
                      ? "bg-green-600"
                      : "bg-red-600"
                  }`}
                >
                  {kitchen.acceptingOrders
                    ? "ACCEPTING ORDERS"
                    : "NOT ACCEPTING ORDERS"}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                {kitchen.name}
              </h1>

              <p className="mt-2 text-sm text-white/90 sm:text-base">
                {kitchen.description}
              </p>
            </div>
          </div>

          {/* KITCHEN INFORMATION */}

          <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4 sm:p-7">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-yellow-50 p-3 text-yellow-600">
                <Star size={21} fill="currentColor" />
              </div>

              <div>
                <p className="font-bold text-gray-900">
                  {Number(kitchen.rating).toFixed(1)} / 5
                </p>

                <p className="text-xs text-gray-500">
                  {kitchen.reviews} reviews
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-50 p-3 text-green-700">
                <Clock3 size={21} />
              </div>

              <div>
                <p className="font-bold text-gray-900">
                  {kitchen.deliveryTime
                    ? `${kitchen.deliveryTime} min`
                    : "Not available"}
                </p>

                <p className="text-xs text-gray-500">
                  Delivery time
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Bike size={21} />
              </div>

              <div>
                <p className="font-bold text-gray-900">
                  {kitchen.deliveryFee != null
                    ? `₹${kitchen.deliveryFee}`
                    : "Not available"}
                </p>

                <p className="text-xs text-gray-500">
                  Delivery fee
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <MapPin size={21} />
              </div>

              <div>
                <p className="font-bold text-gray-900">
                  {kitchen.distance
                    ? kitchen.distance
                    : "Not available"}
                </p>

                <p className="text-xs text-gray-500">
                  Distance
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* KITCHEN DETAILS */}

        <section className="mt-7 grid gap-6 lg:grid-cols-3">

          <div className="rounded-2xl border border-gray-100 bg-white p-6 lg:col-span-2">

            <div className="flex items-center gap-2">
              <ChefHat className="text-green-700" size={22} />

              <h2 className="text-lg font-bold text-gray-900">
                About this kitchen
              </h2>
            </div>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              {kitchen.description || "No description available."}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {kitchen.cuisine.length > 0 ? (
                kitchen.cuisine.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-800"
                  >
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-400">
                  Cuisine information not available.
                </span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6">

            <h2 className="text-lg font-bold text-gray-900">
              Kitchen information
            </h2>

            <div className="mt-5 space-y-4 text-sm">

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-green-700" />

                <div>
                  <p className="font-semibold text-gray-800">
                    Location
                  </p>

                  <p className="mt-1 text-gray-500">
                    {kitchen.address || "Address not available"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 size={18} className="mt-0.5 text-green-700" />

                <div>
                  <p className="font-semibold text-gray-800">
                    Opening hours
                  </p>

                  <p className="mt-1 text-gray-500">
                    {openingHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="mt-0.5 text-green-700" />

                <div>
                  <p className="font-semibold text-gray-800">
                    Food preparation
                  </p>

                  <p className="mt-1 text-gray-500">
                    Freshly prepared after ordering
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <BadgeCheck size={18} className="mt-0.5 text-green-700" />

                <div>
                  <p className="font-semibold text-gray-800">
                    Starting price
                  </p>

                  <p className="mt-1 text-gray-500">
                    From ₹{kitchen.startingPrice}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FOOD MENU */}

        <section className="mt-10" id="menu">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-green-700">
                Freshly prepared for you
              </p>

              <h2 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Explore the menu
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Choose your favourite meals from {kitchen.name}.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search food items..."
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

          </div>

          {/* MENU CATEGORIES */}

          <div className="mt-6 flex gap-2 overflow-x-auto pb-3">

            {menuCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-green-700 text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:text-green-700"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* FOOD CARDS */}

          {filteredMenu.length > 0 ? (

            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {filteredMenu.map((food) => {
                const quantity = getQuantity(food.id);

                return (
                  <article
                    key={food.id}
                    className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >

                    <div className="relative h-48 overflow-hidden">

                      <img
                        src={food.image}
                        alt={food.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-green-800">
                        {food.category}
                      </span>

                    </div>

                    <div className="p-5">

                      <div className="flex items-start justify-between gap-3">

                        <div>
                          <h3 className="font-bold text-gray-900">
                            {food.name}
                          </h3>

                          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                            {food.description}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 rounded border p-1 ${
                            food.veg
                              ? "border-green-600"
                              : "border-red-600"
                          }`}
                        >
                          <span
                            className={`block h-2 w-2 rounded-full ${
                              food.veg
                                ? "bg-green-600"
                                : "bg-red-600"
                            }`}
                          />
                        </span>

                      </div>

                      <div className="mt-5 flex items-center justify-between">

                        <span className="text-xl font-extrabold text-gray-900">
                          ₹{food.price}
                        </span>

                        {quantity === 0 ? (

                          <button
                            onClick={() => addToCart(food)}
                            disabled={!kitchen.acceptingOrders}
                            className="flex items-center gap-2 rounded-xl border border-green-700 px-4 py-2.5 text-sm font-bold text-green-700 transition hover:bg-green-700 hover:text-white disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
                          >
                            <Plus size={16} />
                            Add
                          </button>

                        ) : (

                          <div className="flex items-center gap-3 rounded-xl bg-green-700 px-3 py-2 text-white">

                            <button
                              onClick={() =>
                                changeQuantity(food.id, -1)
                              }
                              aria-label="Decrease quantity"
                            >
                              <Minus size={16} />
                            </button>

                            <span className="min-w-4 text-center text-sm font-bold">
                              {quantity}
                            </span>

                            <button
                              onClick={() =>
                                changeQuantity(food.id, 1)
                              }
                              aria-label="Increase quantity"
                            >
                              <Plus size={16} />
                            </button>

                          </div>
                        )}

                      </div>
                    </div>
                  </article>
                );
              })}

            </div>

          ) : (

            <div className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white py-14 text-center">

              <Search size={35} className="mx-auto text-gray-300" />

              <h3 className="mt-3 font-bold text-gray-800">
                No food items found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Try another search or select a different category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-4 text-sm font-bold text-green-700"
              >
                Clear filters
              </button>

            </div>

          )}

        </section>

        {/* REVIEWS */}

        <section className="mt-12">

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-green-700">
                Customer feedback
              </p>

              <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
                Reviews & ratings
              </h2>
            </div>

            <div className="flex items-center gap-2">

              <Star
                size={23}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="text-2xl font-extrabold text-gray-900">
                {Number(kitchen.rating).toFixed(1)}
              </span>

              <span className="text-sm text-gray-500">
                ({kitchen.reviews} reviews)
              </span>

            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-gray-100 bg-white p-8 text-center">

            <Star
              size={35}
              className="mx-auto text-gray-300"
            />

            <h3 className="mt-3 font-bold text-gray-800">
              Reviews coming soon
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Customer reviews will appear here once the review
              service is connected.
            </p>

          </div>

          <Link
            to="/user/reviews"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900"
          >
            View all reviews <ArrowRight size={16} />
          </Link>

        </section>

        {/* BOTTOM CTA */}

        <section className="mt-12 overflow-hidden rounded-3xl bg-green-800 p-7 text-white sm:p-10">

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            <div>
              <p className="text-sm font-semibold text-green-200">
                YOUR NEXT MEAL IS WAITING
              </p>

              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                Hungry? Order something delicious.
              </h2>

              <p className="mt-2 text-sm text-green-100">
                Freshly prepared meals delivered to your doorstep.
              </p>
            </div>

            <button
              onClick={() =>
                document
                  .getElementById("menu")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-green-800 transition hover:bg-green-50"
            >
              Explore Menu <ArrowRight size={17} />
            </button>

          </div>
        </section>

      </main>

      {/* FLOATING CART SUMMARY */}

      {cartCount > 0 && (

        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl">

          <div className="flex items-center justify-between gap-4 rounded-2xl bg-green-800 p-4 text-white shadow-2xl">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-white/15 p-2.5">
                <ShoppingBag size={22} />
              </div>

              <div>
                <p className="text-sm font-bold">
                  {cartCount} item{cartCount > 1 ? "s" : ""} in cart
                </p>

                <p className="text-xs text-green-100">
                  Total: ₹{cartTotal}
                </p>
              </div>

            </div>

            <Link
              to="/user/cart"
              className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-green-800 hover:bg-green-50"
            >
              View Cart <ArrowRight size={16} />
            </Link>

          </div>
        </div>
      )}

      {/* FOOTER */}

      <footer className="mt-14 border-t border-gray-200 bg-white py-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">

          <Link
            to="/user/dashboard"
            className="text-xl font-extrabold text-green-800"
          >
            TiffinBox
          </Link>

          <p className="text-xs text-gray-500">
            © 2027 TiffinBox. Fresh food, delivered with care.
          </p>

          <Link
            to="/user/support"
            className="text-sm font-semibold text-green-700 hover:text-green-900"
          >
            Help & Support
          </Link>

        </div>
      </footer>

    </div>
  );
}
