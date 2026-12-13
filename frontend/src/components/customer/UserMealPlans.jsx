
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  ChefHat,
  Clock,
  Leaf,
  Search,
  ShieldCheck,
  Star,
  Utensils,
  X,
  Zap,
} from "lucide-react";

const mealPlans = [
  {
    id: 1,
    name: "Daily Lunch Plan",
    category: "Daily",
    type: "Veg",
    duration: "1 Day",
    price: 149,
    originalPrice: 179,
    meals: 1,
    mealsLabel: "Lunch",
    description: "A fresh, homestyle lunch delivered to your doorstep.",
    kitchen: "Maa Ka Kitchen",
    rating: 4.8,
    popular: false,
    features: [
      "1 freshly prepared lunch",
      "4 chapatis",
      "Seasonal sabzi and dal",
      "Rice, salad and pickle",
    ],
  },
  {
    id: 2,
    name: "Weekly Homestyle Plan",
    category: "Weekly",
    type: "Veg",
    duration: "7 Days",
    price: 899,
    originalPrice: 1199,
    meals: 7,
    mealsLabel: "Lunch",
    description: "Enjoy a different homestyle meal every day.",
    kitchen: "Daily Dabba House",
    rating: 4.9,
    popular: true,
    features: [
      "7 freshly prepared lunches",
      "Daily changing menu",
      "Dal, sabzi and roti",
      "Rice and salad",
      "Flexible meal pause",
    ],
  },
  {
    id: 3,
    name: "Monthly Saver Plan",
    category: "Monthly",
    type: "Veg",
    duration: "30 Days",
    price: 2999,
    originalPrice: 3999,
    meals: 30,
    mealsLabel: "Lunch",
    description: "Your everyday lunch sorted for the entire month.",
    kitchen: "Ghar Jaisa Khana",
    rating: 4.9,
    popular: true,
    features: [
      "30 homestyle lunches",
      "Rotating weekly menu",
      "Fresh ingredients",
      "Pause subscription option",
      "Priority customer support",
    ],
  },
  {
    id: 4,
    name: "Lunch & Dinner Plan",
    category: "Monthly",
    type: "Veg",
    duration: "30 Days",
    price: 4999,
    originalPrice: 5999,
    meals: 60,
    mealsLabel: "Lunch + Dinner",
    description: "Complete daily meals for a comfortable routine.",
    kitchen: "Maa Ka Kitchen",
    rating: 4.8,
    popular: false,
    features: [
      "30 lunches",
      "30 dinners",
      "Fresh daily preparation",
      "Balanced homestyle meals",
      "Flexible pause option",
    ],
  },
  {
    id: 5,
    name: "Protein Power Plan",
    category: "Weekly",
    type: "Non-Veg",
    duration: "7 Days",
    price: 1299,
    originalPrice: 1499,
    meals: 7,
    mealsLabel: "Lunch",
    description: "Protein-rich meals for an active lifestyle.",
    kitchen: "Healthy Bites",
    rating: 4.7,
    popular: false,
    features: [
      "7 protein-focused lunches",
      "Chicken and egg options",
      "Balanced portions",
      "Freshly prepared meals",
    ],
  },
  {
    id: 6,
    name: "Family Monthly Plan",
    category: "Monthly",
    type: "Veg",
    duration: "30 Days",
    price: 7999,
    originalPrice: 9499,
    meals: 60,
    mealsLabel: "2 Meals Daily",
    description: "A convenient monthly food plan for two people.",
    kitchen: "The Punjabi Tadka",
    rating: 4.9,
    popular: false,
    features: [
      "60 meals for two people",
      "Lunch and dinner",
      "Variety of homestyle dishes",
      "Scheduled deliveries",
      "Flexible pause option",
    ],
  },
];

const categories = ["All Plans", "Daily", "Weekly", "Monthly"];
const foodTypes = ["All", "Veg", "Non-Veg"];

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

export default function UserMealPlans() {
  const [category, setCategory] = useState("All Plans");
  const [foodType, setFoodType] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [subscribing, setSubscribing] = useState(false);
  const [message, setMessage] = useState("");

  const filteredPlans = useMemo(() => {
    return mealPlans.filter((plan) => {
      const matchesCategory =
        category === "All Plans" || plan.category === category;

      const matchesType =
        foodType === "All" || plan.type === foodType;

      const query = search.toLowerCase();

      const matchesSearch =
        plan.name.toLowerCase().includes(query) ||
        plan.kitchen.toLowerCase().includes(query) ||
        plan.description.toLowerCase().includes(query);

      return matchesCategory && matchesType && matchesSearch;
    });
  }, [category, foodType, search]);

  const choosePlan = (plan) => {
    setSelectedPlan(plan);
    setMessage("");
  };

  const confirmPlan = () => {
    if (!selectedPlan) return;

    try {
      localStorage.setItem(
        "tiffinbox_selected_meal_plan",
        JSON.stringify({
          ...selectedPlan,
          selectedAt: new Date().toISOString(),
        })
      );

      setSubscribing(true);
      setMessage("Plan selected successfully! Your selection has been saved.");
    } catch {
      setMessage("Unable to save your selection. Please try again.");
    }
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setSubscribing(false);
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#f7faf7] text-gray-800">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="rounded-xl bg-green-600 p-2 text-white">
              <ChefHat size={23} />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-green-800">
              TiffinBox
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
            <Link to="/user/dashboard" className="hover:text-green-700">
              Home
            </Link>
            <Link to="/user/kitchens" className="hover:text-green-700">
              Kitchens
            </Link>
            <Link to="/user/daily-menu" className="hover:text-green-700">
              Daily Menu
            </Link>
            <Link to="/user/plans" className="font-bold text-green-700">
              Meal Plans
            </Link>
          </nav>

          <Link
            to="/user/cart"
            className="rounded-xl border border-green-200 px-4 py-2 text-sm font-semibold text-green-700 hover:bg-green-50"
          >
            My Cart
          </Link>
        </div>
      </header> */}

      {/* Hero */}
      <section className="overflow-hidden bg-gradient-to-br from-green-800 via-green-700 to-emerald-600 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
              <Zap size={16} />
              Eat better. Save more.
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl">
              Your daily meals,
              <span className="block text-green-200">
                sorted with a plan.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-green-50">
              Choose a meal plan that fits your routine. Get fresh,
              homestyle food from your favourite cloud kitchens.
            </p>

            <a
              href="#available-plans"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-green-800 shadow-lg transition hover:bg-green-50"
            >
              Explore Meal Plans
              <ArrowRight size={18} />
            </a>

            <div className="mt-9 flex flex-wrap gap-6 text-sm text-green-50">
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} /> Flexible plans
              </span>
              <span className="flex items-center gap-2">
                <Leaf size={18} /> Fresh meals
              </span>
              <span className="flex items-center gap-2">
                <BadgeCheck size={18} /> Trusted kitchens
              </span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-white p-6 text-gray-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Popular choice
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-green-800">
                      Monthly Saver
                    </h3>
                  </div>
                  <div className="rounded-xl bg-green-100 p-3 text-green-700">
                    <CalendarDays size={27} />
                  </div>
                </div>

                <div className="my-6 flex items-end gap-2">
                  <span className="text-4xl font-extrabold">₹2,999</span>
                  <span className="pb-1 text-sm text-gray-400 line-through">
                    ₹3,999
                  </span>
                  <span className="mb-1 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                    Save 25%
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    "30 freshly prepared lunches",
                    "Daily changing menu",
                    "Flexible pause option",
                  ].map((item) => (
                    <p
                      key={item}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <Check size={17} className="text-green-600" />
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
        {[
          {
            icon: <WalletIcon />,
            title: "Save with subscriptions",
            desc: "Get better value with longer-duration plans.",
          },
          {
            icon: <Utensils size={22} />,
            title: "Fresh everyday meals",
            desc: "Enjoy meals prepared by cloud kitchens.",
          },
          {
            icon: <Clock size={22} />,
            title: "Convenient scheduling",
            desc: "Choose a plan that fits your daily routine.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold">{item.title}</h3>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Plans */}
      <section
        id="available-plans"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-green-700">
            Find your perfect plan
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
            Explore Meal Plans
          </h2>
          <p className="mt-2 text-gray-500">
            Pick a plan based on your food preferences and routine.
          </p>
        </div>

        {/* Search */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search plans or kitchens..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {foodTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFoodType(type)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  foodType === type
                    ? "bg-green-700 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-green-50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                category === item
                  ? "bg-green-700 text-white shadow-md"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-green-300 hover:text-green-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing <strong className="text-gray-800">{filteredPlans.length}</strong>{" "}
            plans
          </p>
          {(category !== "All Plans" ||
            foodType !== "All" ||
            search !== "") && (
            <button
              onClick={() => {
                setCategory("All Plans");
                setFoodType("All");
                setSearch("");
              }}
              className="text-sm font-semibold text-green-700 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredPlans.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
            <Search className="mx-auto text-gray-300" size={40} />
            <h3 className="mt-4 text-xl font-bold">No meal plans found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filters.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredPlans.map((plan) => {
              const savings = Math.round(
                ((plan.originalPrice - plan.price) / plan.originalPrice) * 100
              );

              return (
                <article
                  key={plan.id}
                  className="relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {plan.popular && (
                    <div className="absolute right-4 top-4 z-10 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                      Most Popular
                    </div>
                  )}

                  <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6">
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl bg-white p-3 text-green-700 shadow-sm">
                        <Utensils size={25} />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          plan.type === "Veg"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {plan.type}
                      </span>
                    </div>

                    <p className="mt-5 text-sm font-semibold text-green-700">
                      {plan.category} Plan
                    </p>
                    <h3 className="mt-1 text-2xl font-extrabold text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                      {plan.description}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-extrabold text-gray-900">
                        {formatPrice(plan.price)}
                      </span>
                      <span className="pb-1 text-sm text-gray-400 line-through">
                        {formatPrice(plan.originalPrice)}
                      </span>
                      <span className="mb-1 ml-auto rounded-lg bg-green-50 px-2 py-1 text-xs font-bold text-green-700">
                        {savings}% OFF
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-gray-50 p-3">
                        <p className="text-xs text-gray-500">Duration</p>
                        <p className="mt-1 font-bold">{plan.duration}</p>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-3">
                        <p className="text-xs text-gray-500">Meals included</p>
                        <p className="mt-1 font-bold">{plan.meals}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-b border-gray-100 pb-4">
                      <span className="text-sm text-gray-500">
                        {plan.mealsLabel}
                      </span>
                      <span className="flex items-center gap-1 text-sm font-bold text-amber-600">
                        <Star size={15} fill="currentColor" />
                        {plan.rating}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                        What's included
                      </p>
                      <ul className="mt-3 space-y-2">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-gray-600"
                          >
                            <Check
                              size={16}
                              className="mt-0.5 shrink-0 text-green-600"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 rounded-xl bg-green-50 p-3">
                      <p className="text-xs text-gray-500">Provided by</p>
                      <p className="mt-1 font-bold text-green-800">
                        {plan.kitchen}
                      </p>
                    </div>

                    <button
                      onClick={() => choosePlan(plan)}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 py-3.5 font-bold text-white transition hover:bg-green-800"
                    >
                      Choose This Plan
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-green-900 p-8 text-white md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-extrabold">
              Want to explore individual meals first?
            </h2>
            <p className="mt-2 text-sm text-green-100">
              Browse kitchens and discover today's freshly prepared menu.
            </p>
          </div>
          <Link
            to="/user/kitchens"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-green-800 hover:bg-green-50"
          >
            Explore Kitchens
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Plan Selection Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <CalendarDays size={24} />
              </div>
              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-gray-900">
              Confirm your plan
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Review your selection before continuing.
            </p>

            <div className="mt-5 rounded-xl border border-green-100 bg-green-50 p-4">
              <h3 className="font-bold text-green-900">
                {selectedPlan.name}
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                {selectedPlan.duration} · {selectedPlan.meals} meals
              </p>
              <p className="mt-3 text-2xl font-extrabold text-green-800">
                {formatPrice(selectedPlan.price)}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Kitchen: {selectedPlan.kitchen}
              </p>
            </div>

            {message && (
              <div className="mt-4 rounded-xl bg-green-50 p-3 text-sm font-medium text-green-800">
                {message}
              </div>
            )}

            {subscribing ? (
              <button
                onClick={closeModal}
                className="mt-5 w-full rounded-xl bg-green-700 py-3 font-bold text-white hover:bg-green-800"
              >
                Done
              </button>
            ) : (
              <button
                onClick={confirmPlan}
                className="mt-5 w-full rounded-xl bg-green-700 py-3 font-bold text-white hover:bg-green-800"
              >
                Confirm Plan Selection
              </button>
            )}

            <p className="mt-3 text-center text-xs text-gray-400">
              Demo selection only. Payment and subscription activation are not
              connected yet.
            </p>
          </div>
        </div>
      )}

      <footer className="border-t border-gray-100 bg-white py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} TiffinBox. Fresh food, made simple.
      </footer>
    </div>
  );
}

function WalletIcon() {
  return <BadgeCheck size={22} />;
}
