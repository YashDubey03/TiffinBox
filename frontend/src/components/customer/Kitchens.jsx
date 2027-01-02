
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  Clock,
  Heart,
  SlidersHorizontal,
  ChevronDown,
  ArrowRight,
  Utensils,
  ChefHat,
  Navigation,
  Filter,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

const cuisineFallback = [
  "All",
  "North Indian",
  "South Indian",
  "Homemade",
  "Healthy",
  "Thali",
  "Punjabi",
];

export default function Kitchens() {
  // =====================================================
  // STATES
  // =====================================================

  const [kitchens, setKitchens] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");

  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [maxPrice, setMaxPrice] = useState(300);

  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH KITCHENS FROM BACKEND
  // =====================================================

  useEffect(() => {
    let isMounted = true;

    const fetchKitchens = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          search: search.trim(),
          cuisine:
            selectedCuisine === "All" ? "" : selectedCuisine,
          onlyOpen: onlyOpen ? "true" : "false",
          onlyVeg: onlyVeg ? "true" : "false",
          maxPrice,
          sortBy,
          page: 1,
          limit: 50,
        };

        const response = await axiosInstance.get(
          "/user/kitchens",
          { params }
        );

        if (!isMounted) return;

        const fetchedKitchens = response.data?.kitchens || [];

        // Convert backend response into frontend-friendly data
        const formattedKitchens = fetchedKitchens.map((kitchen) => ({
          id: kitchen._id || kitchen.id,

          name: kitchen.name || kitchen.shopName || "Kitchen",

          cuisine: Array.isArray(kitchen.cuisine)
            ? kitchen.cuisine
            : [],

          description: kitchen.description || "",

          rating: Number(kitchen.rating) || 0,

          reviews: Number(kitchen.totalReviews) || 0,

          deliveryTime: `${Number(kitchen.deliveryTime) || 35} min`,

          startingPrice: Number(kitchen.startingPrice) || 0,

          image: kitchen.image || "",

          banner: kitchen.banner || kitchen.image || "",

          badge:
            kitchen.featuredBadge ||
            (kitchen.isFeatured ? "Featured" : ""),

          open: Boolean(kitchen.isOpen),

          veg: Boolean(kitchen.isVeg),

          featured: Boolean(kitchen.isFeatured),

          acceptingOrders: Boolean(kitchen.acceptingOrders),
        }));

        setKitchens(formattedKitchens);
      } catch (err) {
        console.error("Fetch Kitchens Error:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load kitchens. Please try again."
          );
          setKitchens([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchKitchens();

    return () => {
      isMounted = false;
    };
  }, [
    search,
    selectedCuisine,
    onlyOpen,
    onlyVeg,
    maxPrice,
    sortBy,
  ]);

  // =====================================================
  // CUISINE OPTIONS FROM DATABASE
  // =====================================================

  const cuisineOptions = useMemo(() => {
    const databaseCuisines = kitchens.flatMap(
      (kitchen) => kitchen.cuisine
    );

    const uniqueCuisines = [
      ...new Set(databaseCuisines.filter(Boolean)),
    ];

    return ["All", ...uniqueCuisines];
  }, [kitchens]);

  // =====================================================
  // FEATURED KITCHENS
  // =====================================================

  const featuredKitchens = useMemo(() => {
    return kitchens.filter((kitchen) => kitchen.featured);
  }, [kitchens]);

  // =====================================================
  // FAVORITES
  // =====================================================

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // =====================================================
  // RESET FILTERS
  // =====================================================

  const resetFilters = () => {
    setSearch("");
    setSelectedCuisine("All");
    setSortBy("recommended");
    setOnlyOpen(false);
    setOnlyVeg(false);
    setMaxPrice(300);
  };

  // =====================================================
  // RETRY
  // =====================================================

  const retryFetch = () => {
    // Trigger a fresh request by changing search state
    setSearch((previous) => previous);
    window.location.reload();
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* BREADCRUMB */}

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link
            to="/user/dashboard"
            className="hover:text-green-800"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-green-800 font-semibold">
            Explore Kitchens
          </span>
        </div>

        {/* HERO SECTION */}

        <section className="relative bg-green-900 rounded-3xl overflow-hidden p-7 sm:p-10 text-white">

          <div className="absolute -right-10 -top-24 w-80 h-80 rounded-full border-[40px] border-white/10" />

          <div className="relative z-10 max-w-2xl">

            <span className="text-green-200 text-xs font-bold tracking-widest">
              DISCOVER LOCAL FOOD
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold mt-3">
              Explore Cloud Kitchens
            </h1>

            <p className="text-green-100 mt-3 leading-7">
              Find your favourite homemade food, explore local
              kitchens and discover meals prepared fresh for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-7">

              <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 flex-1">

                <Search
                  size={20}
                  className="text-gray-400 shrink-0"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search kitchen or cuisine..."
                  className="w-full outline-none text-gray-800 text-sm"
                />

              </div>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("kitchen-results")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-xl font-semibold"
              >
                Find Kitchens
              </button>

            </div>
          </div>
        </section>

        {/* LOCATION AND STATS */}

        <section className="flex flex-col sm:flex-row justify-between gap-4 mt-7">

          <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3">

            <div className="bg-green-50 text-green-800 p-2 rounded-lg">
              <MapPin size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Your delivery location
              </p>

              <Link
                to="/user/addresses"
                className="font-semibold text-sm flex items-center gap-1"
              >
                Select delivery address
                <ChevronDown size={15} />
              </Link>
            </div>

          </div>

          <div className="flex gap-3">

            <div className="bg-white border border-gray-100 rounded-xl px-4 py-3">
              <p className="text-xl font-bold text-green-800">
                {loading ? "..." : kitchens.length}
              </p>

              <p className="text-xs text-gray-500">
                Kitchens found
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl px-4 py-3">
              <p className="text-xl font-bold text-green-800">
                {loading
                  ? "..."
                  : kitchens.filter((k) => k.open).length}
              </p>

              <p className="text-xs text-gray-500">
                Currently open
              </p>
            </div>

          </div>
        </section>

        {/* FEATURED KITCHENS */}

        {!loading && featuredKitchens.length > 0 && (
          <section className="mt-10">

            <div className="flex justify-between items-center mb-5">

              <div>
                <p className="text-green-700 text-xs font-bold tracking-wider">
                  HANDPICKED FOR YOU
                </p>

                <h2 className="text-2xl font-bold mt-1">
                  Featured Kitchens
                </h2>
              </div>

            </div>

            <div className="grid md:grid-cols-3 gap-5">

              {featuredKitchens.map((kitchen) => (

                <Link
                  key={kitchen.id}
                  to={`/user/kitchens/${kitchen.id}`}
                  className="relative h-64 rounded-2xl overflow-hidden group bg-gray-200"
                >

                  {kitchen.banner ? (
                    <img
                      src={kitchen.banner}
                      alt={kitchen.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ChefHat size={50} className="text-gray-400" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  <div className="absolute bottom-0 left-0 p-5 text-white">

                    {kitchen.badge && (
                      <span className="bg-green-600 text-xs font-bold px-3 py-1 rounded-full">
                        {kitchen.badge}
                      </span>
                    )}

                    <h3 className="font-bold text-xl mt-3">
                      {kitchen.name}
                    </h3>

                    <p className="text-sm text-white/80 mt-1">
                      {kitchen.cuisine.join(" • ")}
                    </p>

                    <div className="flex items-center gap-3 mt-3 text-sm">

                      <span className="flex items-center gap-1">
                        <Star size={14} fill="currentColor" />

                        {kitchen.rating > 0
                          ? kitchen.rating.toFixed(1)
                          : "New"}
                      </span>

                      <span>{kitchen.deliveryTime}</span>

                    </div>
                  </div>

                </Link>

              ))}

            </div>
          </section>
        )}

        {/* KITCHEN RESULTS */}

        <section
          id="kitchen-results"
          className="mt-12 scroll-mt-28"
        >

          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">

            <div>

              <p className="text-green-700 text-xs font-bold tracking-wider">
                FIND YOUR NEXT FAVOURITE
              </p>

              <h2 className="text-2xl font-bold mt-1">
                All Cloud Kitchens
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {loading
                  ? "Loading kitchens..."
                  : `${kitchens.length} kitchens match your preferences.`}
              </p>

            </div>

            <div className="flex gap-2">

              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:border-green-700"
              >
                <SlidersHorizontal size={17} />
                Filters
                <Filter size={14} />
              </button>

              <div className="relative">

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2.5 pr-9 text-sm font-semibold outline-none focus:border-green-700"
                >
                  <option value="recommended">
                    Recommended
                  </option>

                  <option value="rating">
                    Top Rated
                  </option>

                  <option value="price-low">
                    Price: Low to High
                  </option>

                  <option value="price-high">
                    Price: High to Low
                  </option>

                  <option value="delivery">
                    Fastest Delivery
                  </option>
                </select>

                <ChevronDown
                  size={15}
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />

              </div>
            </div>
          </div>

          {/* FILTER PANEL */}

          {showFilters && (

            <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-6">

              <div className="flex justify-between items-center mb-5">

                <h3 className="font-bold text-lg">
                  Filter Kitchens
                </h3>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-sm text-green-800 font-semibold"
                >
                  Reset all
                </button>

              </div>

              <div className="grid md:grid-cols-3 gap-6">

                {/* CUISINE FILTER */}

                <div>

                  <label className="block text-sm font-semibold mb-3">
                    Cuisine Type
                  </label>

                  <div className="flex flex-wrap gap-2">

                    {(cuisineOptions.length > 1
                      ? cuisineOptions
                      : cuisineFallback
                    ).map((cuisine) => (

                      <button
                        key={cuisine}
                        type="button"
                        onClick={() => setSelectedCuisine(cuisine)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border ${
                          selectedCuisine === cuisine
                            ? "bg-green-800 text-white border-green-800"
                            : "bg-white text-gray-600 border-gray-200"
                        }`}
                      >
                        {cuisine}
                      </button>

                    ))}

                  </div>
                </div>

                {/* PRICE FILTER */}

                <div>

                  <label className="block text-sm font-semibold mb-3">
                    Starting Price: Up to ₹{maxPrice}
                  </label>

                  <input
                    type="range"
                    min="50"
                    max="300"
                    step="10"
                    value={maxPrice}
                    onChange={(e) =>
                      setMaxPrice(Number(e.target.value))
                    }
                    className="w-full accent-green-800"
                  />

                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>₹50</span>
                    <span>₹300+</span>
                  </div>

                </div>

                {/* OPEN AND VEG FILTERS */}

                <div className="space-y-4">

                  <label className="flex items-center gap-3 text-sm font-medium cursor-pointer">

                    <input
                      type="checkbox"
                      checked={onlyOpen}
                      onChange={(e) =>
                        setOnlyOpen(e.target.checked)
                      }
                      className="accent-green-800 w-4 h-4"
                    />

                    Open kitchens only

                  </label>

                  <label className="flex items-center gap-3 text-sm font-medium cursor-pointer">

                    <input
                      type="checkbox"
                      checked={onlyVeg}
                      onChange={(e) =>
                        setOnlyVeg(e.target.checked)
                      }
                      className="accent-green-800 w-4 h-4"
                    />

                    Pure vegetarian kitchens

                  </label>

                </div>

              </div>
            </div>
          )}

          {/* QUICK CUISINE FILTERS */}

          <div className="flex gap-2 overflow-x-auto pb-3 mb-5">

            {(cuisineOptions.length > 1
              ? cuisineOptions
              : cuisineFallback
            ).map((cuisine) => (

              <button
                key={cuisine}
                type="button"
                onClick={() => setSelectedCuisine(cuisine)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-semibold border transition ${
                  selectedCuisine === cuisine
                    ? "bg-green-800 text-white border-green-800"
                    : "bg-white border-gray-200 text-gray-600 hover:border-green-700"
                }`}
              >
                {cuisine}
              </button>

            ))}

          </div>

          {/* LOADING STATE */}

          {loading && (

            <div className="bg-white border border-gray-100 rounded-2xl py-16 text-center">

              <LoaderCircle
                size={40}
                className="mx-auto text-green-800 animate-spin"
              />

              <h3 className="font-bold text-lg mt-4">
                Finding kitchens near you...
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Please wait while we load available kitchens.
              </p>

            </div>
          )}

          {/* ERROR STATE */}

          {!loading && error && (

            <div className="bg-white border border-red-100 rounded-2xl py-16 px-5 text-center">

              <ChefHat
                size={42}
                className="mx-auto text-red-300"
              />

              <h3 className="font-bold text-lg mt-4">
                Something went wrong
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {error}
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 bg-green-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
              >
                <RefreshCw size={15} />
                Try Again
              </button>

            </div>
          )}

          {/* EMPTY STATE */}

          {!loading && !error && kitchens.length === 0 && (

            <div className="bg-white border border-gray-100 rounded-2xl py-16 px-5 text-center">

              <ChefHat
                size={42}
                className="mx-auto text-gray-300"
              />

              <h3 className="font-bold text-lg mt-4">
                No kitchens found
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 bg-green-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                Clear Filters
              </button>

            </div>
          )}

          {/* RESULTS GRID */}

          {!loading && !error && kitchens.length > 0 && (

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {kitchens.map((kitchen) => (

                <article
                  key={kitchen.id}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition"
                >

                  {/* IMAGE */}

                  <div className="relative">

                    <Link to={`/user/kitchens/${kitchen.id}`}>

                      {kitchen.image ? (

                        <img
                          src={kitchen.image}
                          alt={kitchen.name}
                          className="w-full h-52 object-cover"
                        />

                      ) : (

                        <div className="w-full h-52 bg-green-50 flex items-center justify-center">
                          <ChefHat
                            size={45}
                            className="text-green-300"
                          />
                        </div>

                      )}

                    </Link>

                    {kitchen.badge && (

                      <span className="absolute top-3 left-3 bg-white text-green-800 text-xs font-bold px-3 py-1.5 rounded-full">
                        {kitchen.badge}
                      </span>

                    )}

                    <button
                      type="button"
                      onClick={() => toggleFavorite(kitchen.id)}
                      className="absolute top-3 right-3 bg-white p-2.5 rounded-full shadow-sm"
                      aria-label="Save kitchen"
                    >

                      <Heart
                        size={19}
                        className={
                          favorites.includes(kitchen.id)
                            ? "text-red-500 fill-red-500"
                            : "text-gray-500"
                        }
                      />

                    </button>

                    <span
                      className={`absolute bottom-3 left-3 text-xs font-bold px-3 py-1.5 rounded-full ${
                        kitchen.open
                          ? "bg-green-600 text-white"
                          : "bg-gray-800 text-white"
                      }`}
                    >
                      {kitchen.open
                        ? "Open Now"
                        : "Currently Closed"}
                    </span>

                  </div>

                  {/* KITCHEN DETAILS */}

                  <div className="p-5">

                    <div className="flex justify-between gap-3 items-start">

                      <div>

                        <Link to={`/user/kitchens/${kitchen.id}`}>

                          <h3 className="text-lg font-bold hover:text-green-800">
                            {kitchen.name}
                          </h3>

                        </Link>

                        <p className="text-xs text-gray-500 mt-1">
                          {kitchen.cuisine.length
                            ? kitchen.cuisine.join(" • ")
                            : "Homemade food"}
                        </p>

                      </div>

                      <span className="bg-green-50 text-green-800 rounded-lg px-2 py-1 flex items-center gap-1 text-sm font-bold shrink-0">

                        <Star size={14} fill="currentColor" />

                        {kitchen.rating > 0
                          ? kitchen.rating.toFixed(1)
                          : "New"}

                      </span>

                    </div>

                    <p className="text-sm text-gray-500 mt-3 leading-6 line-clamp-2">
                      {kitchen.description}
                    </p>

                    {/* DELIVERY INFORMATION */}

                    <div className="grid grid-cols-2 gap-3 mt-5 py-4 border-y border-gray-100">

                      <div>

                        <p className="text-xs text-gray-400">
                          Delivery Time
                        </p>

                        <p className="text-sm font-semibold mt-1 flex items-center gap-1">

                          <Clock
                            size={14}
                            className="text-green-700"
                          />

                          {kitchen.deliveryTime}

                        </p>

                      </div>

                      <div>

                        <p className="text-xs text-gray-400">
                          Kitchen Type
                        </p>

                        <p className="text-sm font-semibold mt-1 flex items-center gap-1">

                          <Navigation
                            size={14}
                            className="text-green-700"
                          />

                          {kitchen.veg ? "Pure Veg" : "Veg & Non-Veg"}

                        </p>

                      </div>

                    </div>

                    {/* PRICE AND BUTTON */}

                    <div className="flex items-center justify-between mt-4">

                      <div>

                        <p className="text-xs text-gray-400">
                          Starting from
                        </p>

                        <p className="text-xl font-bold">
                          ₹{kitchen.startingPrice}
                        </p>

                      </div>

                      <Link
                        to={`/user/kitchens/${kitchen.id}`}
                        className="bg-green-800 hover:bg-green-900 text-white rounded-xl px-4 py-2.5 flex items-center gap-2 text-sm font-semibold transition"
                      >
                        View Kitchen
                        <ArrowRight size={16} />
                      </Link>

                    </div>

                  </div>
                </article>

              ))}

            </div>
          )}

        </section>

        {/* HELP BANNER */}

        <section className="mt-12 bg-white border border-gray-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-4">

            <div className="bg-green-50 text-green-800 p-3 rounded-xl">
              <Utensils size={25} />
            </div>

            <div>

              <h3 className="font-bold">
                Can't find your favourite food?
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Try searching by cuisine or browse our food categories.
              </p>

            </div>

          </div>

          <Link
            to="/user/categories"
            className="bg-green-800 hover:bg-green-900 text-white rounded-xl px-5 py-3 text-sm font-semibold whitespace-nowrap"
          >
            Browse Categories
          </Link>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="bg-white border-t border-gray-100 mt-16">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row justify-between items-center gap-4">

          <Link
            to="/user/dashboard"
            className="flex items-center gap-2"
          >

            <div className="bg-green-800 text-white p-2 rounded-lg">
              <Utensils size={18} />
            </div>

            <span className="text-lg font-bold text-green-900">
              TiffinBox
            </span>

          </Link>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-500">

            <Link to="/user/orders">Orders</Link>

            <Link to="/user/favourites">Favourites</Link>

            <Link to="/user/support">Help & Support</Link>

          </div>

          <p className="text-xs text-gray-400">
            Homemade happiness, delivered fresh.
          </p>

        </div>

      </footer>

    </div>
  );
}
