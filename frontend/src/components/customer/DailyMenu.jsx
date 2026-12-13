
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Leaf,
  MapPin,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Utensils,
  X,
} from "lucide-react";

const menuItems = [
  {
    id: "101",
    name: "Homestyle Veg Thali",
    description: "Dal, seasonal sabzi, 4 rotis, rice, salad and pickle.",
    price: 149,
    category: "Lunch",
    kitchenId: "1",
    kitchenName: "Maa Ka Kitchen",
    rating: 4.8,
    deliveryTime: "25-35 min",
    isVeg: true,
    date: 0,
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700",
    tag: "Bestseller",
  },
  {
    id: "102",
    name: "Masala Dosa",
    description: "Crispy dosa filled with spiced potato masala and chutneys.",
    price: 89,
    category: "Breakfast",
    kitchenId: "3",
    kitchenName: "South Spice Kitchen",
    rating: 4.7,
    deliveryTime: "20-30 min",
    isVeg: true,
    date: 0,
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700",
    tag: "Popular",
  },
  {
    id: "103",
    name: "Protein Power Bowl",
    description: "Fresh vegetables, paneer, sprouts and healthy grains.",
    price: 179,
    category: "Dinner",
    kitchenId: "2",
    kitchenName: "Healthy Bites",
    rating: 4.9,
    deliveryTime: "25-35 min",
    isVeg: true,
    date: 0,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    tag: "Healthy choice",
  },
  {
    id: "104",
    name: "Paneer Butter Masala",
    description: "Creamy paneer curry served with soft butter naan.",
    price: 169,
    category: "Dinner",
    kitchenId: "5",
    kitchenName: "The Punjabi Tadka",
    rating: 4.8,
    deliveryTime: "30-40 min",
    isVeg: true,
    date: 0,
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",
    tag: "Chef's special",
  },
  {
    id: "105",
    name: "Dal Tadka Rice",
    description: "Yellow dal tempered with spices and steamed rice.",
    price: 99,
    category: "Lunch",
    kitchenId: "4",
    kitchenName: "Daily Dabba House",
    rating: 4.6,
    deliveryTime: "20-30 min",
    isVeg: true,
    date: 1,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700",
    tag: "Value meal",
  },
  {
    id: "106",
    name: "Aloo Paratha",
    description: "Stuffed potato parathas with curd and homemade pickle.",
    price: 69,
    category: "Breakfast",
    kitchenId: "1",
    kitchenName: "Maa Ka Kitchen",
    rating: 4.7,
    deliveryTime: "20-30 min",
    isVeg: true,
    date: 1,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
    tag: "Homemade",
  },
  {
    id: "107",
    name: "Chole Bhature",
    description: "Spicy Punjabi chole with fluffy golden bhature.",
    price: 119,
    category: "Lunch",
    kitchenId: "5",
    kitchenName: "The Punjabi Tadka",
    rating: 4.8,
    deliveryTime: "25-35 min",
    isVeg: true,
    date: 2,
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=700",
    tag: "Popular",
  },
  {
    id: "108",
    name: "Regular Dabba",
    description: "A balanced everyday meal with roti, sabzi and dal.",
    price: 89,
    category: "Dinner",
    kitchenId: "6",
    kitchenName: "Ghar Jaisa Khana",
    rating: 4.6,
    deliveryTime: "25-35 min",
    isVeg: true,
    date: 2,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    tag: "Daily special",
  },
];

const mealCategories = [
  { name: "All Meals", icon: Utensils },
  { name: "Breakfast", icon: Clock },
  { name: "Lunch", icon: Flame },
  { name: "Dinner", icon: ShoppingBag },
];

function getDateLabel(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  if (offset === 0) return "Today";
  if (offset === 1) return "Tomorrow";

  return date.toLocaleDateString("en-IN", {
    weekday: "short",
  });
}

function getFullDate(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export default function UserDailyMenu() {
  const navigate = useNavigate();

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All Meals");
  const [foodType, setFoodType] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartCount, setCartCount] = useState(() => {
    try {
      const cart = JSON.parse(localStorage.getItem("tiffinbox_cart")) || [];
      return cart.reduce((total, item) => total + item.quantity, 0);
    } catch {
      return 0;
    }
  });
  const [addedItem, setAddedItem] = useState("");

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesDay = item.date === selectedDay;
      const matchesCategory =
        selectedCategory === "All Meals" ||
        item.category === selectedCategory;
      const matchesType =
        foodType === "All" ||
        (foodType === "Veg" && item.isVeg) ||
        (foodType === "Non-Veg" && !item.isVeg);
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.kitchenName.toLowerCase().includes(searchTerm.toLowerCase());

      return (
        matchesDay &&
        matchesCategory &&
        matchesType &&
        matchesSearch
      );
    });
  }, [selectedDay, selectedCategory, foodType, searchTerm]);

  const addToCart = (food) => {
    try {
      const cart = JSON.parse(localStorage.getItem("tiffinbox_cart")) || [];
      const existingItem = cart.find((item) => item.id === food.id);

      let updatedCart;

      if (existingItem) {
        updatedCart = cart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [
          ...cart,
          {
            id: food.id,
            name: food.name,
            price: food.price,
            image: food.image,
            quantity: 1,
            kitchenId: food.kitchenId,
            kitchenName: food.kitchenName,
          },
        ];
      }

      localStorage.setItem("tiffinbox_cart", JSON.stringify(updatedCart));
      setCartCount(
        updatedCart.reduce((total, item) => total + item.quantity, 0)
      );
      setAddedItem(food.id);

      setTimeout(() => setAddedItem(""), 1500);
    } catch (error) {
      console.error("Unable to update cart:", error);
    }
  };

  const resetFilters = () => {
    setSelectedCategory("All Meals");
    setFoodType("All");
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white">
              <Utensils size={22} />
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link to="/user/dashboard" className="hover:text-green-600">
              Home
            </Link>
            <Link to="/user/kitchens" className="hover:text-green-600">
              Kitchens
            </Link>
            <Link to="/user/categories" className="hover:text-green-600">
              Categories
            </Link>
            <Link
              to="/user/daily-menu"
              className="font-semibold text-green-700"
            >
              Daily Menu
            </Link>
            <Link to="/user/plans" className="hover:text-green-600">
              Meal Plans
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/user/cart"
              className="relative rounded-xl border border-gray-200 p-2.5 hover:bg-green-50"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-600 px-1 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              to="/user/profile"
              className="hidden rounded-xl bg-green-100 px-4 py-2 text-sm font-semibold text-green-800 sm:block"
            >
              My Account
            </Link>
          </div>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/user/dashboard" className="hover:text-green-700">
            Home
          </Link>
          <ChevronRight size={15} />
          <span className="font-semibold text-green-700">Daily Menu</span>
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
              Discover fresh homemade meals from cloud kitchens around you.
              Choose your favourites and get them delivered to your doorstep.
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

        {/* Date selector */}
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

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-3">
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
                    selectedDay === day ? "text-green-700" : "text-gray-500"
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
                    <Check size={14} /> Selected
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Category filters */}
        <section className="mt-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Explore the Menu
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Find something delicious for your next meal.
              </p>
            </div>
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

        {/* Search and filters */}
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
              placeholder="Search meals or kitchens..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["All", "Veg", "Non-Veg"].map((type) => (
              <button
                key={type}
                onClick={() => setFoodType(type)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                  foodType === type
                    ? "bg-green-100 text-green-800"
                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {type === "Veg" && (
                  <Leaf size={14} className="mr-1 inline" />
                )}
                {type}
              </button>
            ))}

            <button
              onClick={resetFilters}
              className="flex items-center gap-1 rounded-xl px-3 py-3 text-sm font-semibold text-gray-500 hover:bg-gray-100"
            >
              <X size={15} />
              Clear
            </button>
          </div>
        </section>

        {/* Food cards */}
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
            <p className="text-sm text-gray-500">
              {filteredItems.length} meals found
            </p>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((food) => (
                <article
                  key={food.id}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <button
                    onClick={() => navigate(`/user/food/${food.id}`)}
                    className="relative block h-52 w-full overflow-hidden text-left"
                  >
                    <img
                      src={food.image}
                      alt={food.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-green-800 shadow-sm">
                      {food.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold text-gray-800 shadow-sm">
                      <Star size={13} className="fill-yellow-400 text-yellow-400" />
                      {food.rating}
                    </span>
                  </button>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {food.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                          {food.description}
                        </p>
                      </div>
                      <span
                        className={`mt-1 h-4 w-4 shrink-0 rounded-sm border-2 ${
                          food.isVeg ? "border-green-600" : "border-red-500"
                        }`}
                      >
                        <span
                          className={`m-auto mt-[3px] block h-1.5 w-1.5 rounded-full ${
                            food.isVeg ? "bg-green-600" : "bg-red-500"
                          }`}
                        />
                      </span>
                    </div>

                    <Link
                      to={`/user/kitchens/${food.kitchenId}`}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-900"
                    >
                      <MapPin size={14} />
                      {food.kitchenName}
                    </Link>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xl font-extrabold text-gray-900">
                          ₹{food.price}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                          <Clock size={13} />
                          {food.deliveryTime}
                        </p>
                      </div>

                      <button
                        onClick={() => addToCart(food)}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                          addedItem === food.id
                            ? "bg-green-100 text-green-800"
                            : "bg-green-700 text-white hover:bg-green-800"
                        }`}
                      >
                        {addedItem === food.id ? (
                          <>
                            <Check size={16} /> Added
                          </>
                        ) : (
                          <>
                            <Plus size={17} /> Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                <Utensils size={28} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">
                No meals found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try another date or change your filters.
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

        {/* Meal plan banner */}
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
                Choose a weekly or monthly meal plan and enjoy convenient
                homemade food without placing an order every day.
              </p>
            </div>

            <Link
              to="/user/plans"
              className="flex shrink-0 items-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
            >
              Explore Meal Plans <ArrowRight size={17} />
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
            <Link to="/user/support" className="hover:text-green-700">
              Help & Support
            </Link>
            <Link to="/user/orders" className="hover:text-green-700">
              My Orders
            </Link>
            <Link to="/user/profile" className="hover:text-green-700">
              My Profile
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}