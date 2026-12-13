
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChefHat,
  Clock3,
  Heart,
  MapPin,
  Search,
  Star,
  Trash2,
  Utensils,
} from "lucide-react";

const STORAGE_KEY = "tiffinbox_favourite_kitchens";

const kitchens = [
  {
    id: 1,
    name: "Maa Ka Kitchen",
    cuisine: "North Indian, Homemade",
    description: "Homemade meals prepared with fresh ingredients and traditional recipes.",
    rating: 4.8,
    reviews: 245,
    deliveryTime: "25-35 min",
    distance: "1.2 km",
    startingPrice: 89,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
    badge: "Bestseller",
    open: true,
    veg: true,
  },
  {
    id: 2,
    name: "Healthy Bites",
    cuisine: "Healthy, Salads",
    description: "Nutritious meals, protein bowls and healthy everyday food.",
    rating: 4.6,
    reviews: 182,
    deliveryTime: "20-30 min",
    distance: "2.1 km",
    startingPrice: 129,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    badge: "Healthy Choice",
    open: true,
    veg: true,
  },
  {
    id: 3,
    name: "South Spice Kitchen",
    cuisine: "South Indian",
    description: "Authentic South Indian food made fresh every day.",
    rating: 4.7,
    reviews: 156,
    deliveryTime: "30-40 min",
    distance: "3 km",
    startingPrice: 79,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800",
    badge: "Popular",
    open: true,
    veg: true,
  },
  {
    id: 4,
    name: "Daily Dabba House",
    cuisine: "Homestyle, Thali",
    description: "Affordable daily tiffin meals for students and working professionals.",
    rating: 4.5,
    reviews: 210,
    deliveryTime: "25-40 min",
    distance: "1.8 km",
    startingPrice: 99,
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800",
    badge: "Daily Meals",
    open: true,
    veg: true,
  },
  {
    id: 5,
    name: "The Punjabi Tadka",
    cuisine: "Punjabi, North Indian",
    description: "Rich Punjabi flavours, parathas, curries and satisfying meals.",
    rating: 4.4,
    reviews: 134,
    deliveryTime: "35-45 min",
    distance: "3.5 km",
    startingPrice: 119,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
    badge: "Special Menu",
    open: false,
    veg: true,
  },
  {
    id: 6,
    name: "Ghar Jaisa Khana",
    cuisine: "Homemade, Indian",
    description: "Simple, comforting ghar-jaisa food for every day.",
    rating: 4.9,
    reviews: 320,
    deliveryTime: "20-35 min",
    distance: "1.5 km",
    startingPrice: 89,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
    badge: "Top Rated",
    open: true,
    veg: true,
  },
];

function readFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.map(Number) : [];
  } catch {
    return [];
  }
}

function KitchenCard({ kitchen, onRemove }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img
          src={kitchen.image}
          alt={kitchen.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-green-700 shadow-sm">
          {kitchen.badge}
        </span>

        <button
          type="button"
          onClick={() => onRemove(kitchen.id)}
          title="Remove from saved kitchens"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow transition hover:bg-red-50"
        >
          <Heart size={19} fill="currentColor" />
        </button>

        {!kitchen.open && (
          <span className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-3 py-1 text-xs font-medium text-white">
            Currently closed
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {kitchen.name}
            </h3>
            <p className="mt-1 text-sm text-gray-500">{kitchen.cuisine}</p>
          </div>

          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-green-50 px-2 py-1 text-sm font-semibold text-green-700">
            <Star size={14} fill="currentColor" />
            {kitchen.rating}
          </span>
        </div>

        <p className="mb-4 line-clamp-2 text-sm leading-6 text-gray-500">
          {kitchen.description}
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Clock3 size={14} />
            {kitchen.deliveryTime}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={14} />
            {kitchen.distance}
          </span>
          <span>{kitchen.reviews} reviews</span>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-lg font-bold text-gray-900">
              ₹{kitchen.startingPrice}
            </p>
          </div>

          <Link
            to={`/user/kitchens/${kitchen.id}`}
            className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            View Kitchen
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function UserFavourites() {
  const navigate = useNavigate();

  const [favouriteIds, setFavouriteIds] = useState(readFavourites);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [showOpenOnly, setShowOpenOnly] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favouriteIds));
  }, [favouriteIds]);

  const savedKitchens = useMemo(() => {
    let result = kitchens.filter((kitchen) =>
      favouriteIds.includes(kitchen.id)
    );

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (kitchen) =>
          kitchen.name.toLowerCase().includes(query) ||
          kitchen.cuisine.toLowerCase().includes(query)
      );
    }

    if (showOpenOnly) {
      result = result.filter((kitchen) => kitchen.open);
    }

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "price-low") {
      result.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.startingPrice - a.startingPrice);
    }

    return result;
  }, [favouriteIds, search, sortBy, showOpenOnly]);

  const removeFavourite = (id) => {
    setFavouriteIds((previous) => previous.filter((item) => item !== id));
  };

  const clearFavourites = () => {
    if (window.confirm("Remove all kitchens from your saved list?")) {
      setFavouriteIds([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white">
              <ChefHat size={23} />
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/user/kitchens"
              className="hidden text-sm font-semibold text-gray-600 hover:text-green-700 sm:block"
            >
              Explore Kitchens
            </Link>
            <Link
              to="/user/cart"
              className="rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-100"
            >
              My Cart
            </Link>
          </div>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page heading */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-green-700"
        >
          <ArrowLeft size={17} />
          Go Back
        </button>

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-green-600">
              <Heart size={21} fill="currentColor" />
              <span className="text-sm font-bold uppercase tracking-wider">
                Your favourites
              </span>
            </div>

            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Saved Kitchens
            </h1>

            <p className="mt-2 text-gray-500">
              Your favourite cloud kitchens, all in one place.
            </p>
          </div>

          {favouriteIds.length > 0 && (
            <button
              onClick={clearFavourites}
              className="flex items-center gap-2 self-start rounded-xl border border-red-100 bg-white px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50 sm:self-auto"
            >
              <Trash2 size={16} />
              Clear All
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="mb-7 rounded-2xl bg-green-700 p-6 text-white sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-green-100">
                Your saved collection
              </p>
              <h2 className="mt-2 text-3xl font-extrabold">
                {favouriteIds.length}{" "}
                {favouriteIds.length === 1 ? "Kitchen" : "Kitchens"}
              </h2>
              <p className="mt-2 text-sm text-green-100">
                Keep your favourite food spots close.
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <Heart size={32} fill="white" />
            </div>
          </div>
        </div>

        {/* Search and filters */}
        {favouriteIds.length > 0 && (
          <div className="mb-7 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search saved kitchens..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={showOpenOnly}
                onChange={(e) => setShowOpenOnly(e.target.checked)}
                className="h-4 w-4 accent-green-600"
              />
              Open now
            </label>
          </div>
        )}

        {/* Kitchen cards */}
        {savedKitchens.length > 0 ? (
          <>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Your Kitchens
              </h2>
              <span className="text-sm text-gray-500">
                {savedKitchens.length} results
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedKitchens.map((kitchen) => (
                <KitchenCard
                  key={kitchen.id}
                  kitchen={kitchen}
                  onRemove={removeFavourite}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-200 bg-white px-5 py-16 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
              {favouriteIds.length === 0 ? (
                <Heart size={35} />
              ) : (
                <Search size={35} />
              )}
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              {favouriteIds.length === 0
                ? "No saved kitchens yet"
                : "No kitchens found"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              {favouriteIds.length === 0
                ? "Explore cloud kitchens and tap the heart icon to save the ones you love. You can find them here whenever you need them."
                : "Try another search or change your filters to find your saved kitchens."}
            </p>

            {favouriteIds.length === 0 && (
              <Link
                to="/user/kitchens"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                <Utensils size={18} />
                Explore Kitchens
                <ArrowRight size={17} />
              </Link>
            )}

            {favouriteIds.length > 0 && (
              <button
                onClick={() => {
                  setSearch("");
                  setShowOpenOnly(false);
                  setSortBy("recommended");
                }}
                className="mt-5 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
