
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  Clock,
  Heart,
  SlidersHorizontal,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Utensils,
  ChefHat,
  ShoppingCart,
  Bell,
  Menu,
  X,
  Navigation,
  IndianRupee,
  CheckCircle2,
  Filter,
  UserRound,
} from "lucide-react";

const kitchenData = [
  {
    id: 1,
    name: "Maa Ka Kitchen",
    cuisine: ["North Indian", "Homemade"],
    description:
      "Fresh homemade meals prepared with traditional recipes and quality ingredients.",
    rating: 4.8,
    reviews: 248,
    deliveryTime: "25–35 min",
    distance: "1.2 km",
    startingPrice: 80,
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900",
    banner:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900",
    badge: "Popular",
    open: true,
    veg: true,
    featured: true,
  },
  {
    id: 2,
    name: "Healthy Bites",
    cuisine: ["Healthy", "Salads"],
    description:
      "Nutritious and balanced meals for people who love eating healthy.",
    rating: 4.7,
    reviews: 186,
    deliveryTime: "20–30 min",
    distance: "2.1 km",
    startingPrice: 100,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
    banner:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900",
    badge: "Healthy Choice",
    open: true,
    veg: true,
    featured: true,
  },
  {
    id: 3,
    name: "South Spice Kitchen",
    cuisine: ["South Indian", "Traditional"],
    description:
      "Authentic South Indian food with delicious traditional flavours.",
    rating: 4.6,
    reviews: 154,
    deliveryTime: "30–40 min",
    distance: "3.4 km",
    startingPrice: 70,
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?w=900",
    banner:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=900",
    badge: "Bestseller",
    open: true,
    veg: true,
    featured: false,
  },
  {
    id: 4,
    name: "Daily Dabba House",
    cuisine: ["Thali", "North Indian"],
    description:
      "Affordable daily lunch and dinner boxes for students and working professionals.",
    rating: 4.5,
    reviews: 120,
    deliveryTime: "25–40 min",
    distance: "1.8 km",
    startingPrice: 65,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
    banner:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900",
    badge: "Budget Friendly",
    open: true,
    veg: true,
    featured: false,
  },
  {
    id: 5,
    name: "The Punjabi Tadka",
    cuisine: ["North Indian", "Punjabi"],
    description:
      "Rich Punjabi flavours, delicious curries and filling meal combinations.",
    rating: 4.7,
    reviews: 203,
    deliveryTime: "30–45 min",
    distance: "4.2 km",
    startingPrice: 110,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=900",
    banner:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900",
    badge: "Top Rated",
    open: true,
    veg: false,
    featured: true,
  },
  {
    id: 6,
    name: "Ghar Jaisa Khana",
    cuisine: ["Homemade", "Thali"],
    description:
      "Simple, comforting home-style meals made fresh every day.",
    rating: 4.4,
    reviews: 98,
    deliveryTime: "35–45 min",
    distance: "5.1 km",
    startingPrice: 75,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=900",
    banner:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
    badge: "Homemade",
    open: false,
    veg: true,
    featured: false,
  },
];

const cuisineOptions = [
  "All",
  "North Indian",
  "South Indian",
  "Homemade",
  "Healthy",
  "Thali",
  "Punjabi",
];

export default function Kitchens() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [maxPrice, setMaxPrice] = useState(300);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  const kitchens = useMemo(() => {
    let result = kitchenData.filter((kitchen) => {
      const query = search.toLowerCase();

      const matchesSearch =
        kitchen.name.toLowerCase().includes(query) ||
        kitchen.description.toLowerCase().includes(query) ||
        kitchen.cuisine.some((item) =>
          item.toLowerCase().includes(query)
        );

      const matchesCuisine =
        selectedCuisine === "All" ||
        kitchen.cuisine.includes(selectedCuisine);

      const matchesOpen = !onlyOpen || kitchen.open;
      const matchesVeg = !onlyVeg || kitchen.veg;
      const matchesPrice = kitchen.startingPrice <= maxPrice;

      return (
        matchesSearch &&
        matchesCuisine &&
        matchesOpen &&
        matchesVeg &&
        matchesPrice
      );
    });

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "price-low") {
      result.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.startingPrice - a.startingPrice);
    } else if (sortBy === "delivery") {
      result.sort(
        (a, b) =>
          parseInt(a.deliveryTime) - parseInt(b.deliveryTime)
      );
    } else if (sortBy === "distance") {
      result.sort(
        (a, b) =>
          parseFloat(a.distance) - parseFloat(b.distance)
      );
    }

    return result;
  }, [
    search,
    selectedCuisine,
    sortBy,
    onlyOpen,
    onlyVeg,
    maxPrice,
  ]);

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedCuisine("All");
    setSortBy("recommended");
    setOnlyOpen(false);
    setOnlyVeg(false);
    setMaxPrice(300);
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[76px] flex items-center justify-between gap-4">
            <Link to="/user/dashboard" className="flex items-center gap-2">
              <div className="bg-green-800 text-white p-2.5 rounded-xl">
                <Utensils size={23} />
              </div>
              <span className="text-2xl font-bold text-green-900">
                TiffinBox
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
              <Link to="/user/dashboard" className="text-gray-600 hover:text-green-800">
                Home
              </Link>
              <Link to="/user/kitchens" className="text-green-800">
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

            <div className="flex items-center gap-2">
              <Link
                to="/user/cart"
                className="p-2.5 rounded-xl bg-gray-50 hover:bg-green-50"
                aria-label="Shopping cart"
              >
                <ShoppingCart size={21} />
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
                className="hidden sm:flex w-10 h-10 rounded-full bg-green-100 text-green-800 items-center justify-center"
              >
                <UserRound size={20} />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenu(!mobileMenu)}
                className="lg:hidden p-2"
                aria-label="Toggle menu"
              >
                {mobileMenu ? <X size={23} /> : <Menu size={23} />}
              </button>
            </div>
          </div>

          {mobileMenu && (
            <div className="lg:hidden py-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-sm">
              <Link to="/user/dashboard">Home</Link>
              <Link to="/user/categories">Categories</Link>
              <Link to="/user/daily-menu">Daily Menu</Link>
              <Link to="/user/plans">Meal Plans</Link>
              <Link to="/user/orders">My Orders</Link>
              <Link to="/user/profile">My Profile</Link>
            </div>
          )}
        </div>
      </header> */}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to="/user/dashboard" className="hover:text-green-800">
            Home
          </Link>
          <span>/</span>
          <span className="text-green-800 font-semibold">
            Explore Kitchens
          </span>
        </div>

        {/* Hero */}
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
              Find your favourite homemade food, explore local kitchens
              and discover meals prepared fresh for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 flex-1">
                <Search size={20} className="text-gray-400 shrink-0" />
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

        {/* Location and Stats */}
        <section className="flex flex-col sm:flex-row justify-between gap-4 mt-7">
          <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3">
            <div className="bg-green-50 text-green-800 p-2 rounded-lg">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Your delivery location</p>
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
                {kitchens.length}
              </p>
              <p className="text-xs text-gray-500">Kitchens found</p>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl px-4 py-3">
              <p className="text-xl font-bold text-green-800">
                {kitchens.filter((k) => k.open).length}
              </p>
              <p className="text-xs text-gray-500">Currently open</p>
            </div>
          </div>
        </section>

        {/* Featured Kitchen Banner */}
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
            {kitchenData
              .filter((kitchen) => kitchen.featured)
              .map((kitchen) => (
                <Link
                  key={kitchen.id}
                  to={`/user/kitchens/${kitchen.id}`}
                  className="relative h-64 rounded-2xl overflow-hidden group"
                >
                  <img
                    src={kitchen.banner}
                    alt={kitchen.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5 text-white">
                    <span className="bg-green-600 text-xs font-bold px-3 py-1 rounded-full">
                      {kitchen.badge}
                    </span>
                    <h3 className="font-bold text-xl mt-3">
                      {kitchen.name}
                    </h3>
                    <p className="text-sm text-white/80 mt-1">
                      {kitchen.cuisine.join(" • ")}
                    </p>
                    <div className="flex items-center gap-3 mt-3 text-sm">
                      <span className="flex items-center gap-1">
                        <Star size={14} fill="currentColor" />
                        {kitchen.rating}
                      </span>
                      <span>{kitchen.deliveryTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </section>

        {/* Kitchen Results */}
        <section id="kitchen-results" className="mt-12 scroll-mt-28">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6">
            <div>
              <p className="text-green-700 text-xs font-bold tracking-wider">
                FIND YOUR NEXT FAVOURITE
              </p>
              <h2 className="text-2xl font-bold mt-1">
                All Cloud Kitchens
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {kitchens.length} kitchens match your preferences.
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
                  <option value="recommended">Recommended</option>
                  <option value="rating">Top Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="delivery">Fastest Delivery</option>
                  <option value="distance">Nearest First</option>
                </select>
                <ChevronDown
                  size={15}
                  className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-6">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-bold text-lg">Filter Kitchens</h3>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-sm text-green-800 font-semibold"
                >
                  Reset all
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Cuisine Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {cuisineOptions.map((cuisine) => (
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
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-green-800"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-2">
                    <span>₹50</span>
                    <span>₹300+</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-3 text-sm font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyOpen}
                      onChange={(e) => setOnlyOpen(e.target.checked)}
                      className="accent-green-800 w-4 h-4"
                    />
                    Open kitchens only
                  </label>

                  <label className="flex items-center gap-3 text-sm font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyVeg}
                      onChange={(e) => setOnlyVeg(e.target.checked)}
                      className="accent-green-800 w-4 h-4"
                    />
                    Pure vegetarian kitchens
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Cuisine Quick Filters */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-5">
            {cuisineOptions.map((cuisine) => (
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

          {/* Results Grid */}
          {kitchens.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-2xl py-16 px-5 text-center">
              <ChefHat size={42} className="mx-auto text-gray-300" />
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
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {kitchens.map((kitchen) => (
                <article
                  key={kitchen.id}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition"
                >
                  <div className="relative">
                    <Link to={`/user/kitchens/${kitchen.id}`}>
                      <img
                        src={kitchen.image}
                        alt={kitchen.name}
                        className="w-full h-52 object-cover"
                      />
                    </Link>

                    <span className="absolute top-3 left-3 bg-white text-green-800 text-xs font-bold px-3 py-1.5 rounded-full">
                      {kitchen.badge}
                    </span>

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
                      {kitchen.open ? "Open Now" : "Currently Closed"}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex justify-between gap-3 items-start">
                      <div>
                        <Link to={`/user/kitchens/${kitchen.id}`}>
                          <h3 className="text-lg font-bold hover:text-green-800">
                            {kitchen.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-gray-500 mt-1">
                          {kitchen.cuisine.join(" • ")}
                        </p>
                      </div>

                      <span className="bg-green-50 text-green-800 rounded-lg px-2 py-1 flex items-center gap-1 text-sm font-bold shrink-0">
                        <Star size={14} fill="currentColor" />
                        {kitchen.rating}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-3 leading-6 line-clamp-2">
                      {kitchen.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mt-5 py-4 border-y border-gray-100">
                      <div>
                        <p className="text-xs text-gray-400">Delivery Time</p>
                        <p className="text-sm font-semibold mt-1 flex items-center gap-1">
                          <Clock size={14} className="text-green-700" />
                          {kitchen.deliveryTime}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Distance</p>
                        <p className="text-sm font-semibold mt-1 flex items-center gap-1">
                          <Navigation size={14} className="text-green-700" />
                          {kitchen.distance}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div>
                        <p className="text-xs text-gray-400">Starting from</p>
                        <p className="text-xl font-bold">
                          ₹{kitchen.startingPrice}
                        </p>
                      </div>

                      <Link
                        to={`/user/kitchens/${kitchen.id}`}
                        className="bg-green-800 hover:bg-green-900 text-white rounded-xl px-4 py-2.5 flex items-center gap-2 text-sm font-semibold transition"
                      >
                        View Kitchen <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Help Banner */}
        <section className="mt-12 bg-white border border-gray-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-green-50 text-green-800 p-3 rounded-xl">
              <Utensils size={25} />
            </div>
            <div>
              <h3 className="font-bold">Can't find your favourite food?</h3>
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

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Link to="/user/dashboard" className="flex items-center gap-2">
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