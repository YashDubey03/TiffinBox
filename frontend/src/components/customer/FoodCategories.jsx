
import { useMemo, useState } from "react";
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

const categories = [
  {
    id: "thalis",
    name: "Thalis",
    subtitle: "Complete meals",
    count: 18,
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
    color: "bg-orange-50",
  },
  {
    id: "north-indian",
    name: "North Indian",
    subtitle: "Traditional flavours",
    count: 24,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    color: "bg-green-50",
  },
  {
    id: "south-indian",
    name: "South Indian",
    subtitle: "Dosa, idli & more",
    count: 16,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
    color: "bg-yellow-50",
  },
  {
    id: "healthy",
    name: "Healthy Food",
    subtitle: "Nutritious choices",
    count: 12,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    color: "bg-emerald-50",
  },
  {
    id: "breakfast",
    name: "Breakfast",
    subtitle: "Start your day right",
    count: 15,
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=700",
    color: "bg-amber-50",
  },
  {
    id: "snacks",
    name: "Snacks",
    subtitle: "Quick bites",
    count: 20,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
    color: "bg-rose-50",
  },
  {
    id: "paneer",
    name: "Paneer Specials",
    subtitle: "Rich & delicious",
    count: 14,
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
    color: "bg-red-50",
  },
  {
    id: "rice",
    name: "Rice & Combos",
    subtitle: "Comfort in a bowl",
    count: 19,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
    color: "bg-blue-50",
  },
];

const foodItems = [
  {
    id: "101",
    name: "Homestyle Veg Thali",
    description: "Roti, sabzi, dal, rice and salad.",
    price: 149,
    originalPrice: 179,
    rating: 4.8,
    reviews: 125,
    time: "25–35 min",
    kitchen: "Maa Ka Kitchen",
    kitchenId: "1",
    category: "thalis",
    categoryName: "Thalis",
    veg: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
  },
  {
    id: "102",
    name: "Masala Dosa",
    description: "Crispy dosa with potato masala and chutney.",
    price: 89,
    originalPrice: 109,
    rating: 4.7,
    reviews: 98,
    time: "25–40 min",
    kitchen: "South Spice Kitchen",
    kitchenId: "3",
    category: "south-indian",
    categoryName: "South Indian",
    veg: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
  },
  {
    id: "103",
    name: "Protein Power Bowl",
    description: "A balanced bowl packed with nutritious ingredients.",
    price: 179,
    originalPrice: 199,
    rating: 4.6,
    reviews: 76,
    time: "20–30 min",
    kitchen: "Healthy Bites",
    kitchenId: "2",
    category: "healthy",
    categoryName: "Healthy Food",
    veg: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
  },
  {
    id: "104",
    name: "Paneer Butter Masala",
    description: "Creamy paneer gravy with fresh Indian spices.",
    price: 169,
    originalPrice: 189,
    rating: 4.8,
    reviews: 112,
    time: "30–40 min",
    kitchen: "The Punjabi Tadka",
    kitchenId: "5",
    category: "paneer",
    categoryName: "Paneer Specials",
    veg: true,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
  },
  {
    id: "105",
    name: "Dal Tadka Rice",
    description: "Comforting yellow dal served with steamed rice.",
    price: 99,
    originalPrice: 119,
    rating: 4.7,
    reviews: 87,
    time: "25–35 min",
    kitchen: "Maa Ka Kitchen",
    kitchenId: "1",
    category: "rice",
    categoryName: "Rice & Combos",
    veg: true,
    popular: false,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
  },
  {
    id: "106",
    name: "Aloo Paratha",
    description: "Stuffed paratha served with curd and pickle.",
    price: 69,
    originalPrice: 79,
    rating: 4.5,
    reviews: 65,
    time: "20–30 min",
    kitchen: "Ghar Jaisa Khana",
    kitchenId: "6",
    category: "breakfast",
    categoryName: "Breakfast",
    veg: true,
    popular: false,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
  },
  {
    id: "107",
    name: "Chole Bhature",
    description: "Spicy Punjabi chole with fluffy bhature.",
    price: 119,
    originalPrice: 139,
    rating: 4.6,
    reviews: 91,
    time: "30–40 min",
    kitchen: "The Punjabi Tadka",
    kitchenId: "5",
    category: "snacks",
    categoryName: "Snacks",
    veg: true,
    popular: false,
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=700",
  },
  {
    id: "108",
    name: "Regular Dabba",
    description: "Four rotis, seasonal sabzi, dal and rice.",
    price: 89,
    originalPrice: 99,
    rating: 4.5,
    reviews: 73,
    time: "30–40 min",
    kitchen: "Daily Dabba House",
    kitchenId: "4",
    category: "thalis",
    categoryName: "Thalis",
    veg: true,
    popular: false,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
  },
];

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("tiffinbox_cart") || "[]");
  } catch {
    return [];
  }
}

export default function FoodCategories() {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [vegOnly, setVegOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(500);
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState(getCart);
  const [favourites, setFavourites] = useState([]);
  const [notification, setNotification] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const filteredFoods = useMemo(() => {
    let result = [...foodItems];

    if (selectedCategory !== "all") {
      result = result.filter(
        (food) => food.category === selectedCategory,
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (food) =>
          food.name.toLowerCase().includes(query) ||
          food.description.toLowerCase().includes(query) ||
          food.kitchen.toLowerCase().includes(query) ||
          food.categoryName.toLowerCase().includes(query),
      );
    }

    if (vegOnly) {
      result = result.filter((food) => food.veg);
    }

    result = result.filter((food) => food.price <= maxPrice);

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "popular") {
      result.sort((a, b) => Number(b.popular) - Number(a.popular));
    }

    return result;
  }, [selectedCategory, search, sortBy, vegOnly, maxPrice]);

  const showNotification = (message) => {
    setNotification(message);
    window.setTimeout(() => setNotification(""), 2200);
  };

  const addToCart = (food) => {
    const updatedCart = [...cart];
    const existing = updatedCart.find(
      (item) =>
        item.id === food.id && item.kitchenId === food.kitchenId,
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
    localStorage.setItem("tiffinbox_cart", JSON.stringify(updatedCart));
    showNotification(`${food.name} added to cart`);
  };

  const toggleFavourite = (foodId) => {
    setFavourites((previous) =>
      previous.includes(foodId)
        ? previous.filter((id) => id !== foodId)
        : [...previous, foodId],
    );
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSearch("");
    setSortBy("popular");
    setVegOnly(false);
    setMaxPrice(500);
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] text-gray-800">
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
          <span className="font-semibold text-gray-800">Categories</span>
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
              <Search className="ml-3 shrink-0 text-gray-400" size={21} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dishes, cuisines or kitchens..."
                className="min-w-0 flex-1 px-3 py-3 text-sm text-gray-800 outline-none"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="mr-2 rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-20 hidden h-80 w-80 rounded-full border-[35px] border-white/10 lg:block" />
          <div className="pointer-events-none absolute -bottom-32 right-40 hidden h-72 w-72 rounded-full bg-green-700/60 lg:block" />
          <div className="pointer-events-none absolute right-20 top-14 hidden text-green-200/20 lg:block">
            <Utensils size={180} />
          </div>
        </section>

        {/* Category cards */}
        <section className="mt-12">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-green-700">
                Browse by category
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Explore food categories
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Find the perfect meal for every mood.
              </p>
            </div>
            <span className="hidden text-sm text-gray-500 sm:block">
              {categories.length} categories
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  document
                    .getElementById("food-list")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group overflow-hidden rounded-2xl border bg-white text-left transition hover:-translate-y-1 hover:shadow-lg ${
                  selectedCategory === category.id
                    ? "border-green-600 ring-2 ring-green-100"
                    : "border-gray-100"
                }`}
              >
                <div className="relative h-32 overflow-hidden sm:h-40">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-green-800">
                    {category.count} items
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 group-hover:text-green-700">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {category.subtitle}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-xs font-bold text-green-700">
                    Explore <ArrowRight size={14} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Quick picks */}
        <section className="mt-12 grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => {
              setVegOnly(true);
              document
                .getElementById("food-list")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-4 rounded-2xl border border-green-100 bg-green-50 p-5 text-left transition hover:shadow-md"
          >
            <div className="rounded-xl bg-green-700 p-3 text-white">
              <Leaf size={25} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">Pure Veg Choices</h3>
              <p className="mt-1 text-sm text-gray-600">
                Browse vegetarian meals.
              </p>
            </div>
            <ArrowRight className="text-green-700" />
          </button>

          <button
            onClick={() => {
              setSortBy("popular");
              setSelectedCategory("all");
              document
                .getElementById("food-list")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-orange-50 p-5 text-left transition hover:shadow-md"
          >
            <div className="rounded-xl bg-orange-500 p-3 text-white">
              <Flame size={25} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">Popular Dishes</h3>
              <p className="mt-1 text-sm text-gray-600">
                Check out customer favourites.
              </p>
            </div>
            <ArrowRight className="text-orange-600" />
          </button>
        </section>

        {/* Food listing */}
        <section className="mt-14" id="food-list">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-green-700">
                Find your favourite
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                {selectedCategory === "all"
                  ? "Popular food items"
                  : categories.find((c) => c.id === selectedCategory)?.name}
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Showing {filteredFoods.length} food items
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${
                  showFilters
                    ? "border-green-700 bg-green-50 text-green-800"
                    : "border-gray-200 bg-white text-gray-700"
                }`}
              >
                <SlidersHorizontal size={17} />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filters panel */}
          {showFilters && (
            <div className="mt-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Filter food items</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm font-semibold text-green-700"
                >
                  Reset all
                </button>
              </div>

              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Maximum price: ₹{maxPrice}
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="mt-3 w-full accent-green-700"
                  />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>₹50</span>
                    <span>₹500</span>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 self-center">
                  <input
                    type="checkbox"
                    checked={vegOnly}
                    onChange={(e) => setVegOnly(e.target.checked)}
                    className="h-5 w-5 accent-green-700"
                  />
                  <span className="text-sm font-semibold text-gray-700">
                    Show vegetarian food only
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Selected category chips */}
          {(selectedCategory !== "all" || search || vegOnly) && (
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
                      src={food.image}
                      alt={food.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    {food.popular && (
                      <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                        POPULAR
                      </span>
                    )}
                    <button
                      onClick={() => toggleFavourite(food.id)}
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
                      <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-gray-700">
                        <Star
                          size={13}
                          className="fill-yellow-400 text-yellow-400"
                        />
                        {food.rating}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500">
                      {food.description}
                    </p>

                    <Link
                      to={`/user/kitchens/${food.kitchenId}`}
                      className="mt-2 block truncate text-xs font-semibold text-green-700 hover:underline"
                    >
                      {food.kitchen}
                    </Link>

                    <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                      <Clock3 size={13} />
                      {food.time}
                      <span>•</span>
                      {food.reviews} reviews
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <span className="text-lg font-extrabold text-gray-900">
                          ₹{food.price}
                        </span>
                        <span className="ml-2 text-xs text-gray-400 line-through">
                          ₹{food.originalPrice}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(food)}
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
