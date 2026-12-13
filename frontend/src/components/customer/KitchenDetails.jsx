
import { useMemo, useState } from "react";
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
  X,
} from "lucide-react";

const kitchens = [
  {
    id: "1",
    name: "Maa Ka Kitchen",
    tagline: "Homemade food, made with love",
    description:
      "Enjoy fresh, homestyle meals prepared with traditional recipes and carefully selected ingredients. Every meal feels just like home.",
    cuisine: ["North Indian", "Homestyle", "Thali"],
    rating: 4.8,
    reviews: 245,
    deliveryTime: "25–35 min",
    deliveryFee: 20,
    distance: "1.2 km",
    startingPrice: 79,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
    banner:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1600",
    address: "City Centre, Rewa",
    openingTime: "9:00 AM – 10:00 PM",
    veg: true,
    featured: true,
    menu: [
      {
        id: 101,
        name: "Dal Tadka Rice",
        category: "Lunch Specials",
        price: 99,
        description: "Yellow dal tadka served with steamed rice.",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 102,
        name: "Homestyle Veg Thali",
        category: "Thalis",
        price: 149,
        description: "Roti, seasonal sabzi, dal, rice and salad.",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 103,
        name: "Paneer Masala",
        category: "Main Course",
        price: 139,
        description: "Soft paneer cubes in a rich homemade gravy.",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
        veg: true,
      },
      {
        id: 104,
        name: "Aloo Paratha",
        category: "Breakfast",
        price: 69,
        description: "Stuffed paratha served with curd and pickle.",
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
        veg: true,
      },
    ],
  },
  {
    id: "2",
    name: "Healthy Bites",
    tagline: "Eat healthy, live better",
    description:
      "Nutritious and balanced meals prepared for people who want delicious food without compromising on their health goals.",
    cuisine: ["Healthy", "Salads", "Continental"],
    rating: 4.6,
    reviews: 184,
    deliveryTime: "20–30 min",
    deliveryFee: 25,
    distance: "2.1 km",
    startingPrice: 119,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200",
    banner:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1600",
    address: "University Road, Rewa",
    openingTime: "8:00 AM – 9:00 PM",
    veg: true,
    featured: true,
    menu: [
      {
        id: 201,
        name: "Protein Power Bowl",
        category: "Healthy Meals",
        price: 179,
        description: "A balanced bowl with protein-rich ingredients.",
        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 202,
        name: "Fresh Garden Salad",
        category: "Salads",
        price: 119,
        description: "Fresh seasonal vegetables with a light dressing.",
        image:
          "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
        veg: true,
      },
      {
        id: 203,
        name: "Grilled Paneer Bowl",
        category: "Healthy Meals",
        price: 159,
        description: "Grilled paneer with vegetables and rice.",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
        veg: true,
        popular: true,
      },
    ],
  },
  {
    id: "3",
    name: "South Spice Kitchen",
    tagline: "Authentic South Indian flavours",
    description:
      "Discover authentic South Indian food, from crispy dosas to comforting idlis and flavourful rice dishes.",
    cuisine: ["South Indian", "Dosa", "Idli"],
    rating: 4.7,
    reviews: 156,
    deliveryTime: "25–40 min",
    deliveryFee: 20,
    distance: "2.8 km",
    startingPrice: 59,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1200",
    banner:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1600",
    address: "Sirmour Chowk, Rewa",
    openingTime: "7:00 AM – 10:00 PM",
    veg: true,
    menu: [
      {
        id: 301,
        name: "Masala Dosa",
        category: "Dosa",
        price: 89,
        description: "Crispy dosa filled with spiced potato masala.",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 302,
        name: "Idli Sambar",
        category: "Breakfast",
        price: 59,
        description: "Soft idlis served with sambar and chutney.",
        image:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
        veg: true,
      },
      {
        id: 303,
        name: "Veg Fried Rice",
        category: "Rice",
        price: 119,
        description: "South Indian style vegetable rice.",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
        veg: true,
      },
    ],
  },
  {
    id: "4",
    name: "Daily Dabba House",
    tagline: "Your everyday meal partner",
    description:
      "Affordable daily meals and monthly tiffin options for students, working professionals and families.",
    cuisine: ["North Indian", "Daily Meals", "Thali"],
    rating: 4.5,
    reviews: 132,
    deliveryTime: "30–40 min",
    deliveryFee: 15,
    distance: "1.8 km",
    startingPrice: 69,
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200",
    banner:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1600",
    address: "Allahabad Road, Rewa",
    openingTime: "8:00 AM – 9:30 PM",
    veg: true,
    menu: [
      {
        id: 401,
        name: "Regular Dabba",
        category: "Daily Meals",
        price: 89,
        description: "4 rotis, sabzi, dal and rice.",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 402,
        name: "Special Dabba",
        category: "Daily Meals",
        price: 129,
        description: "Special thali with paneer, dal, rice and rotis.",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 403,
        name: "Mini Lunch Box",
        category: "Lunch",
        price: 69,
        description: "A light and affordable everyday lunch.",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
        veg: true,
      },
    ],
  },
  {
    id: "5",
    name: "The Punjabi Tadka",
    tagline: "Full-on Punjabi flavours",
    description:
      "Enjoy rich Punjabi gravies, delicious parathas and hearty meals prepared fresh for every order.",
    cuisine: ["Punjabi", "North Indian", "Paratha"],
    rating: 4.6,
    reviews: 198,
    deliveryTime: "30–40 min",
    deliveryFee: 25,
    distance: "3.2 km",
    startingPrice: 89,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1200",
    banner:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1600",
    address: "Bodabag, Rewa",
    openingTime: "10:00 AM – 11:00 PM",
    veg: true,
    menu: [
      {
        id: 501,
        name: "Chole Bhature",
        category: "Punjabi Specials",
        price: 119,
        description: "Spicy chole served with fluffy bhature.",
        image:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 502,
        name: "Paneer Butter Masala",
        category: "Main Course",
        price: 169,
        description: "Creamy paneer gravy with Punjabi spices.",
        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
        veg: true,
      },
      {
        id: 503,
        name: "Stuffed Paratha",
        category: "Breakfast",
        price: 89,
        description: "Fresh stuffed paratha served with curd.",
        image:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
        veg: true,
      },
    ],
  },
  {
    id: "6",
    name: "Ghar Jaisa Khana",
    tagline: "Simple food, homestyle taste",
    description:
      "Freshly cooked homestyle meals with simple ingredients, familiar flavours and pocket-friendly prices.",
    cuisine: ["Homestyle", "North Indian", "Daily Meals"],
    rating: 4.7,
    reviews: 167,
    deliveryTime: "25–35 min",
    deliveryFee: 20,
    distance: "2.4 km",
    startingPrice: 79,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
    banner:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1600",
    address: "New Bus Stand, Rewa",
    openingTime: "9:00 AM – 10:00 PM",
    veg: true,
    menu: [
      {
        id: 601,
        name: "Ghar Ka Khana",
        category: "Daily Meals",
        price: 109,
        description: "Fresh rotis, sabzi, dal and rice.",
        image:
          "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
        veg: true,
        popular: true,
      },
      {
        id: 602,
        name: "Dal Rice Combo",
        category: "Rice",
        price: 79,
        description: "Comforting dal with steamed rice.",
        image:
          "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
        veg: true,
      },
      {
        id: 603,
        name: "Seasonal Sabzi Thali",
        category: "Thalis",
        price: 139,
        description: "Seasonal vegetable, dal, rice, roti and salad.",
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
        veg: true,
      },
    ],
  },
];

const reviews = [
  {
    name: "Priya Sharma",
    initials: "PS",
    rating: 5,
    date: "2 days ago",
    comment:
      "The food tastes just like homemade food. Packaging was neat and delivery was on time.",
  },
  {
    name: "Rahul Verma",
    initials: "RV",
    rating: 4,
    date: "5 days ago",
    comment:
      "Good quality and quantity for the price. Would definitely order again.",
  },
  {
    name: "Anjali Singh",
    initials: "AS",
    rating: 5,
    date: "1 week ago",
    comment:
      "Fresh food and really nice taste. The thali is worth trying!",
  },
];

function getSavedCart() {
  try {
    return JSON.parse(localStorage.getItem("tiffinbox_cart") || "[]");
  } catch {
    return [];
  }
}

export default function KitchenDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const kitchen = useMemo(
    () => kitchens.find((item) => item.id === id),
    [id],
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(getSavedCart);
  const [favourite, setFavourite] = useState(false);
  const [notification, setNotification] = useState("");

  if (!kitchen) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f7faf7] px-5 text-center">
        <div className="mb-5 rounded-full bg-green-100 p-5 text-green-700">
          <ChefHat size={42} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          Kitchen not found
        </h1>
        <p className="mt-2 text-gray-500">
          This kitchen may have been removed or the link is incorrect.
        </p>
        <Link
          to="/user/kitchens"
          className="mt-6 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
        >
          Explore Kitchens
        </Link>
      </div>
    );
  }

  const categories = [
    "All",
    ...new Set(kitchen.menu.map((item) => item.category)),
  ];

  const filteredMenu = kitchen.menu.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const showNotification = (message) => {
    setNotification(message);
    window.setTimeout(() => setNotification(""), 2200);
  };

  const addToCart = (food) => {
    const updatedCart = [...cart];
    const existingItem = updatedCart.find(
      (item) =>
        item.id === food.id && item.kitchenId === kitchen.id,
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      updatedCart.push({
        id: food.id,
        name: food.name,
        price: food.price,
        image: food.image,
        quantity: 1,
        kitchenId: kitchen.id,
        kitchenName: kitchen.name,
      });
    }

    setCart(updatedCart);
    localStorage.setItem("tiffinbox_cart", JSON.stringify(updatedCart));
    showNotification(`${food.name} added to cart`);
  };

  const changeQuantity = (foodId, amount) => {
    const updatedCart = cart
      .map((item) => {
        if (item.id === foodId && item.kitchenId === kitchen.id) {
          return { ...item, quantity: item.quantity + amount };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
    localStorage.setItem("tiffinbox_cart", JSON.stringify(updatedCart));
  };

  const getQuantity = (foodId) =>
    cart.find(
      (item) => item.id === foodId && item.kitchenId === kitchen.id,
    )?.quantity || 0;

  return (
    <div className="min-h-screen bg-[#f8faf8] text-gray-800">
      {/* Navbar */}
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

      {/* Notification */}
      {notification && (
        <div className="fixed right-5 top-20 z-50 flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          <Check size={18} className="text-green-400" />
          {notification}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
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

        {/* Kitchen Banner */}
        <section className="overflow-hidden rounded-3xl bg-white shadow-sm">
          <div className="relative h-64 sm:h-80">
            <img
              src={kitchen.banner}
              alt={kitchen.name}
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
              </div>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                {kitchen.name}
              </h1>
              <p className="mt-2 text-sm text-white/90 sm:text-base">
                {kitchen.tagline}
              </p>
            </div>
          </div>

          {/* Kitchen Information */}
          <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-yellow-50 p-3 text-yellow-600">
                <Star size={21} fill="currentColor" />
              </div>
              <div>
                <p className="font-bold text-gray-900">
                  {kitchen.rating} / 5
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
                  {kitchen.deliveryTime}
                </p>
                <p className="text-xs text-gray-500">Delivery time</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                <Bike size={21} />
              </div>
              <div>
                <p className="font-bold text-gray-900">
                  ₹{kitchen.deliveryFee}
                </p>
                <p className="text-xs text-gray-500">Delivery fee</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <MapPin size={21} />
              </div>
              <div>
                <p className="font-bold text-gray-900">
                  {kitchen.distance}
                </p>
                <p className="text-xs text-gray-500">Away from you</p>
              </div>
            </div>
          </div>
        </section>

        {/* Kitchen Details */}
        <section className="mt-7 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 lg:col-span-2">
            <div className="flex items-center gap-2">
              <ChefHat className="text-green-700" size={22} />
              <h2 className="text-lg font-bold text-gray-900">
                About this kitchen
              </h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-gray-600">
              {kitchen.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {kitchen.cuisine.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-800"
                >
                  {item}
                </span>
              ))}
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
                  <p className="font-semibold text-gray-800">Location</p>
                  <p className="mt-1 text-gray-500">{kitchen.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 size={18} className="mt-0.5 text-green-700" />
                <div>
                  <p className="font-semibold text-gray-800">Opening hours</p>
                  <p className="mt-1 text-gray-500">
                    {kitchen.openingTime}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 text-green-700"
                />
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

        {/* Food Menu */}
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

          {/* Menu Categories */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => (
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

          {/* Food Cards */}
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
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      {food.popular && (
                        <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">
                          BESTSELLER
                        </span>
                      )}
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
                        <span className="shrink-0 rounded border border-green-600 p-1">
                          <span className="block h-2 w-2 rounded-full bg-green-600" />
                        </span>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-xl font-extrabold text-gray-900">
                          ₹{food.price}
                        </span>

                        {quantity === 0 ? (
                          <button
                            onClick={() => addToCart(food)}
                            className="flex items-center gap-2 rounded-xl border border-green-700 px-4 py-2.5 text-sm font-bold text-green-700 transition hover:bg-green-700 hover:text-white"
                          >
                            <Plus size={16} />
                            Add
                          </button>
                        ) : (
                          <div className="flex items-center gap-3 rounded-xl bg-green-700 px-3 py-2 text-white">
                            <button
                              onClick={() => changeQuantity(food.id, -1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="min-w-4 text-center text-sm font-bold">
                              {quantity}
                            </span>
                            <button
                              onClick={() => changeQuantity(food.id, 1)}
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

        {/* Reviews */}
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
              <Star size={23} className="fill-yellow-400 text-yellow-400" />
              <span className="text-2xl font-extrabold text-gray-900">
                {kitchen.rating}
              </span>
              <span className="text-sm text-gray-500">
                ({kitchen.reviews} reviews)
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-gray-100 bg-white p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-800">
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={15}
                      className={
                        index < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-200"
                      }
                    />
                  ))}
                </div>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {review.comment}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/user/reviews"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900"
          >
            View all reviews <ArrowRight size={16} />
          </Link>
        </section>

        {/* Bottom CTA */}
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

      {/* Floating Cart Summary */}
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

      {/* Footer */}
      <footer className="mt-14 border-t border-gray-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <Link
            to="/user/dashboard"
            className="text-xl font-extrabold text-green-800"
          >
            TiffinBox
          </Link>
          <p className="text-xs text-gray-500">
            © 2026 TiffinBox. Fresh food, delivered with care.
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