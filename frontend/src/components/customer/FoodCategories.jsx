import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Search,
  ShoppingCart,
  Heart,
  Star,
  Clock3,
  Utensils,
  SlidersHorizontal,
  Leaf,
  Flame,
  ChefHat,
  X,
  ChevronRight,
} from "lucide-react";
import axiosInstance from "../../api/axiosInstance";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("tiffinbox_cart") || "[]");
  } catch {
    return [];
  }
}

export default function FoodCategories() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [vegOnly, setVegOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(500);
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState(getCart);
  const [favourites, setFavourites] = useState([]);
  const [notification, setNotification] = useState("");

  // Fetch categories and food items from backend
  useEffect(() => {
    let isMounted = true;

    const fetchFoodData = async () => {
      try {
        setLoading(true);
        setError("");

        const [categoryResponse, foodResponse] = await Promise.all([
          axiosInstance.get("/user/food-categories"),
          axiosInstance.get("/user/food-items"),
        ]);

        if (!isMounted) return;

        if (categoryResponse.data?.success) {
          setCategories(categoryResponse.data.categories || []);
        } else {
          throw new Error(
            categoryResponse.data?.message ||
              "Unable to load food categories."
          );
        }

        if (foodResponse.data?.success) {
          setFoodItems(foodResponse.data.foodItems || []);
        } else {
          throw new Error(
            foodResponse.data?.message || "Unable to load food items."
          );
        }
      } catch (err) {
        console.error("Fetch Food Categories Error:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load food items. Please try again."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchFoodData();

    return () => {
      isMounted = false;
    };
  }, []);

  const cartCount = cart.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0
  );

  const filteredFoods = useMemo(() => {
    let result = [...foodItems];

    if (selectedCategory !== "all") {
      result = result.filter(
        (food) => food.category === selectedCategory
      );
    }

    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter(
        (food) =>
          food.name?.toLowerCase().includes(query) ||
          food.description?.toLowerCase().includes(query) ||
          food.kitchen?.toLowerCase().includes(query) ||
          food.categoryName?.toLowerCase().includes(query)
      );
    }

    if (vegOnly) {
      result = result.filter(
        (food) => food.foodType === "veg" || food.veg === true
      );
    }

    result = result.filter(
      (food) => Number(food.price) <= maxPrice
    );

    if (sortBy === "price-low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
      );
    } else if (sortBy === "popular") {
      result.sort(
        (a, b) =>
          Number(Boolean(b.popular)) - Number(Boolean(a.popular))
      );
    }

    return result;
  }, [
    foodItems,
    selectedCategory,
    search,
    sortBy,
    vegOnly,
    maxPrice,
  ]);

  const showNotification = (message) => {
    setNotification(message);
    window.setTimeout(() => setNotification(""), 2200);
  };

  const addToCart = (food) => {
    const updatedCart = [...cart];

    const existing = updatedCart.find(
      (item) =>
        item.id === food.id && item.kitchenId === food.kitchenId
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      updatedCart.push({
        id: food.id,
        name: food.name,
        price: food.price,
        image: food.image,
        quantity: 1,
        kitchenId: food.kitchenId,
        kitchenName: food.kitchen,
      });
    }

    setCart(updatedCart);
    localStorage.setItem(
      "tiffinbox_cart",
      JSON.stringify(updatedCart)
    );

    showNotification(`${food.name} added to cart`);
  };

  const toggleFavourite = (foodId) => {
    setFavourites((previous) =>
      previous.includes(foodId)
        ? previous.filter((id) => id !== foodId)
        : [...previous, foodId]
    );
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSearch("");
    setSortBy("popular");
    setVegOnly(false);
    setMaxPrice(500);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8faf8]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-green-700" />
          <p className="mt-4 font-semibold text-gray-700">
            Loading delicious food...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faf8] text-gray-800">
      {error && (
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span>{error}</span>
            <button
              onClick={() => window.location.reload()}
              className="font-bold underline"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      {/* <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="rounded-xl bg-green-700 p-2 text-white">
              <Utensils size={21} />
            </div>
            <span className="text-xl font-extrabold text-green-800">
              TiffinBox
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
            <Link to="/user/dashboard" className="hover:text-green-700">
              Home
            </Link>
            <Link to="/user/kitchens" className="hover:text-green-700">
              Kitchens
            </Link>
            <Link to="/user/categories" className="font-bold text-green-700">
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
              className="relative rounded-xl border border-gray-200 p-2.5 hover:bg-green-50"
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
      </nav> */}

      {notification && (
        <div className="fixed right-5 top-20 z-50 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          {notification}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-5 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/user/dashboard" className="hover:text-green-700">
            Home
          </Link>
          <ChevronRight size={15} />
          <span className="font-semibold text-gray-800">
            Categories
          </span>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-green-800 px-6 py-12 text-white sm:px-10 sm:py-16">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-100">
              Explore your cravings
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              What are you
              <br />
              craving today?
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-green-100 sm:text-base">
              Explore delicious meals across different categories. From
              homestyle thalis to healthy bowls, find something you'll love.
            </p>

            <div className="mt-7 flex max-w-xl items-center rounded-2xl bg-white p-2 shadow-lg">
              <Search
                className="ml-3 shrink-0 text-gray-400"
                size={21}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search food, kitchens..."
                className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
              />
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-green-700">
                Find your favourite
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
                Browse Categories
              </h2>
            </div>

            <button
              onClick={() => setSelectedCategory("all")}
              className="text-sm font-bold text-green-700 hover:underline"
            >
              View all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === category.id
                      ? "all"
                      : category.id
                  )
                }
                className={`overflow-hidden rounded-2xl border text-left transition hover:-translate-y-1 hover:shadow-md ${
                  selectedCategory === category.id
                    ? "border-green-700 bg-green-50 ring-2 ring-green-600"
                    : "border-gray-100 bg-white"
                }`}
              >
                <div className="h-28 overflow-hidden bg-gray-100">
                  <img
                    src={
                      category.image ||
                      "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
                    }
                    alt={category.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-3">
                  <h3 className="truncate text-sm font-bold text-gray-900">
                    {category.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {category.count || 0} items
                  </p>
                </div>
              </button>
            ))}
          </div>

          {categories.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-500">
              No food categories available right now.
            </div>
          )}
        </section>

        {/* Food listing */}
        <section className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-green-700">
                Freshly prepared for you
              </p>

              <h2 className="mt-1 text-2xl font-extrabold text-gray-900">
                {selectedCategory === "all"
                  ? "Explore Food"
                  : categories.find(
                      (category) => category.id === selectedCategory
                    )?.name || "Explore Food"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {filteredFoods.length} food items available
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold hover:bg-gray-50"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none"
              >
                <option value="popular">Sort: Popular</option>
                <option value="rating">Sort: Rating</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {showFilters && (
            <div className="mt-5 grid gap-5 rounded-2xl border border-gray-100 bg-white p-5 sm:grid-cols-2">
              <div>
                <label className="mb-3 block text-sm font-bold text-gray-800">
                  Maximum price: ₹{maxPrice}
                </label>

                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) =>
                    setMaxPrice(Number(e.target.value))
                  }
                  className="w-full accent-green-700"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={vegOnly}
                  onChange={(e) => setVegOnly(e.target.checked)}
                  className="h-4 w-4 accent-green-700"
                />

                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Leaf size={17} className="text-green-700" />
                  Vegetarian only
                </span>
              </label>
            </div>
          )}

          {/* Active filters */}
          {(selectedCategory !== "all" || search || vegOnly || maxPrice < 500) && (
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {selectedCategory !== "all" && (
                <button
                  onClick={() => setSelectedCategory("all")}
                  className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-2 text-xs font-semibold text-green-800"
                >
                  {categories.find((c) => c.id === selectedCategory)?.name}
                  <X size={13} />
                </button>
              )}

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-2 text-xs font-semibold text-green-800"
                >
                  Search: {search}
                  <X size={13} />
                </button>
              )}

              {vegOnly && (
                <button
                  onClick={() => setVegOnly(false)}
                  className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-2 text-xs font-semibold text-green-800"
                >
                  Vegetarian
                  <X size={13} />
                </button>
              )}

              <button
                onClick={clearFilters}
                className="text-xs font-bold text-gray-500 underline"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Food cards */}
          {filteredFoods.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredFoods.map((food) => (
                <article
                  key={food.id}
                  onClick={() => navigate(`/user/food/${food.id}`)}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={
                        food.image ||
                        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
                      }
                      alt={food.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {food.popular && (
                      <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                        POPULAR
                      </span>
                    )}

                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleFavourite(food.id);
                      }}
                      aria-label="Toggle favourite"
                      className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-500 shadow hover:text-red-500"
                    >
                      <Heart
                        size={17}
                        className={
                          favourites.includes(food.id)
                            ? "fill-red-500 text-red-500"
                            : ""
                        }
                      />
                    </button>

                    <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-green-800">
                      {food.categoryName}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-gray-900">
                        {food.name}
                      </h3>

                      {Number(food.rating) > 0 && (
                        <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-gray-700">
                          <Star
                            size={13}
                            className="fill-yellow-400 text-yellow-400"
                          />
                          {food.rating}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500">
                      {food.description}
                    </p>

                    <Link
                      to={`/user/kitchens/${food.kitchenId}`}
                      onClick={(event) => event.stopPropagation()}
                      className="mt-2 block truncate text-xs font-semibold text-green-700 hover:underline"
                    >
                      {food.kitchen}
                    </Link>

                    <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                      {food.time && (
                        <>
                          <Clock3 size={13} />
                          {food.time}
                        </>
                      )}

                      {Number(food.reviews) > 0 && (
                        <>
                          {food.time && <span>•</span>}
                          {food.reviews} reviews
                        </>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <span className="text-lg font-extrabold text-gray-900">
                          ₹{food.price}
                        </span>

                        {food.originalPrice && (
                          <span className="ml-2 text-xs text-gray-400 line-through">
                            ₹{food.originalPrice}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          addToCart(food);
                        }}
                        className="rounded-xl bg-green-700 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-green-800"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-white py-16 text-center">
              <Search size={38} className="mx-auto text-gray-300" />

              <h3 className="mt-3 text-lg font-bold text-gray-800">
                No food items found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or filters.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* Meal plans banner */}
        <section className="mt-14 overflow-hidden rounded-3xl bg-[#e9f5eb] p-7 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <span className="text-sm font-bold uppercase tracking-wider text-green-700">
                Save more with subscriptions
              </span>

              <h2 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Your everyday meals, sorted.
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Explore daily, weekly and monthly meal plans from your
                favourite cloud kitchens.
              </p>

              <Link
                to="/user/plans"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
              >
                Explore Meal Plans <ArrowRight size={17} />
              </Link>
            </div>

            <div className="hidden rounded-full bg-white p-8 text-green-700 sm:block">
              <ChefHat size={70} />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-14 border-t border-gray-200 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Link
              to="/user/dashboard"
              className="text-xl font-extrabold text-green-800"
            >
              TiffinBox
            </Link>

            <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-500">
              <Link to="/user/kitchens" className="hover:text-green-700">
                Kitchens
              </Link>

              <Link to="/user/orders" className="hover:text-green-700">
                My Orders
              </Link>

              <Link to="/user/support" className="hover:text-green-700">
                Support
              </Link>
            </div>

            <p className="text-xs text-gray-400">
              © 2026 TiffinBox. All rights reserved.
            </p>
          </div>
        </footer>
      </main>

      {/* Floating cart */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-green-800 p-4 text-white shadow-2xl">
            <div>
              <p className="text-sm font-bold">
                {cartCount} item{cartCount > 1 ? "s" : ""} in cart
              </p>

              <p className="text-xs text-green-100">
                Your cart is ready
              </p>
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
    </div>
  );
}