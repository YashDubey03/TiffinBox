
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  UserRound,
  Phone,
  Mail,
  MapPin,
  Utensils,
  IndianRupee,
  CheckCircle2,
  XCircle,
  AlertCircle,
  PauseCircle,
  PlayCircle,
  CreditCard,
  Package,
  CalendarCheck,
  RotateCcw,
} from "lucide-react";

// ======================================================
// DEMO DATA
// Replace this data with your backend API response later.
// ======================================================

const demoSubscriptions = [
  {
    id: "SUB-1001",
    customer: {
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      address: "Vijay Nagar, Indore, Madhya Pradesh",
    },
    planName: "Monthly Meal Plan",
    planType: "Monthly",
    frequency: "Lunch + Dinner",
    totalMeals: 60,
    price: 4500,
    paymentStatus: "Paid",
    paymentMethod: "UPI",
    transactionId: "TXN20261215001",
    startDate: "2026-12-15",
    status: "Active",
    relaxationDays: 4,

    // Each date has independent lunch and dinner statuses.
    // Status values: pending, delivered, skipped.
    meals: [
      {
        date: "2026-12-15",
        lunch: "delivered",
        dinner: "delivered",
      },
      {
        date: "2026-12-16",
        lunch: "delivered",
        dinner: "delivered",
      },
      {
        date: "2026-12-17",
        lunch: "skipped",
        dinner: "delivered",
      },
      {
        date: "2026-12-18",
        lunch: "delivered",
        dinner: "skipped",
      },
      {
        date: "2026-12-19",
        lunch: "delivered",
        dinner: "delivered",
      },
      {
        date: "2026-12-20",
        lunch: "pending",
        dinner: "pending",
      },
    ],
  },
  {
    id: "SUB-1002",
    customer: {
      name: "Priya Verma",
      email: "priya@gmail.com",
      phone: "9876501234",
      address: "Palasia, Indore, Madhya Pradesh",
    },
    planName: "Weekly Lunch Plan",
    planType: "Weekly",
    frequency: "Lunch",
    totalMeals: 7,
    price: 700,
    paymentStatus: "Paid",
    paymentMethod: "Cash",
    transactionId: "CASH-1002",
    startDate: "2026-12-25",
    status: "Active",
    relaxationDays: 1,
    meals: [
      {
        date: "2026-12-25",
        lunch: "delivered",
        dinner: "pending",
      },
      {
        date: "2026-12-26",
        lunch: "delivered",
        dinner: "pending",
      },
      {
        date: "2026-12-27",
        lunch: "skipped",
        dinner: "pending",
      },
    ],
  },
];

// ======================================================
// DATE HELPERS
// ======================================================

const toLocalDate = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const formatDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const addHours = (dateString, hours) => {
  const date = toLocalDate(dateString);
  date.setHours(date.getHours() + hours);
  return date;
};

const formatDate = (dateString) => {
  if (!dateString) return "N/A";

  return toLocalDate(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatFullDate = (dateString) => {
  if (!dateString) return "N/A";

  return toLocalDate(dateString).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatMonth = (date) =>
  date.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

const getDaysInMonth = (year, month) =>
  new Date(year, month + 1, 0).getDate();

const getFirstDayOfMonth = (year, month) =>
  new Date(year, month, 1).getDay();

const getMealsPerDay = (frequency) => {
  if (frequency === "Lunch + Dinner") return 2;
  return 1;
};

const getStatusClasses = (status) => {
  switch (status) {
    case "delivered":
      return "bg-green-100 text-green-700 border-green-200";

    case "skipped":
      return "bg-orange-100 text-orange-700 border-orange-200";

    default:
      return "bg-gray-100 text-gray-600 border-gray-200";
  }
};

const getStatusLabel = (status) => {
  switch (status) {
    case "delivered":
      return "Delivered";

    case "skipped":
      return "Skipped";

    default:
      return "Pending";
  }
};

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function SubscriptionDetails() {
  const { subscriptionId } = useParams();
  const navigate = useNavigate();

  const [subscriptions, setSubscriptions] = useState(demoSubscriptions);
  const [selectedDate, setSelectedDate] = useState("");
  const [calendarDate, setCalendarDate] = useState(() => new Date());
  const [showAllHistory, setShowAllHistory] = useState(false);

  const subscription = subscriptions.find(
    (item) => item.id === subscriptionId
  );

  // ====================================================
  // UPDATE ONE MEAL SLOT
  // ====================================================

  const updateMealStatus = (date, mealType, status) => {
    if (!subscription) return;

    setSubscriptions((previous) =>
      previous.map((item) => {
        if (item.id !== subscriptionId) return item;

        const existingMeal = item.meals.find(
          (meal) => meal.date === date
        );

        let updatedMeals;

        if (existingMeal) {
          updatedMeals = item.meals.map((meal) =>
            meal.date === date
              ? {
                  ...meal,
                  [mealType]: status,
                }
              : meal
          );
        } else {
          updatedMeals = [
            ...item.meals,
            {
              date,
              lunch: mealType === "lunch" ? status : "pending",
              dinner: mealType === "dinner" ? status : "pending",
            },
          ];
        }

        return {
          ...item,
          meals: updatedMeals,
        };
      })
    );
  };

  // ====================================================
  // CALCULATIONS
  // ====================================================

  const stats = useMemo(() => {
    if (!subscription) return null;

    const mealsPerDay = getMealsPerDay(subscription.frequency);

    const durationDays = Math.ceil(
      subscription.totalMeals / mealsPerDay
    );

    const startDate = toLocalDate(subscription.startDate);

    const originalEndDate = new Date(startDate);
    originalEndDate.setDate(
      originalEndDate.getDate() + durationDays - 1
    );

    const allMealSlots = subscription.meals.flatMap((day) => [
      day.lunch,
      ...(subscription.frequency === "Lunch + Dinner"
        ? [day.dinner]
        : []),
    ]);

    const deliveredMeals = allMealSlots.filter(
      (status) => status === "delivered"
    ).length;

    const skippedMeals = allMealSlots.filter(
      (status) => status === "skipped"
    ).length;

    const pendingMeals = allMealSlots.filter(
      (status) => status === "pending"
    ).length;

    // Every skipped meal slot uses half a relaxation day.
    const allowedSkipSlots = subscription.relaxationDays * 2;

    const usedRelaxationDays = skippedMeals / 2;

    const remainingSkipSlots = Math.max(
      0,
      allowedSkipSlots - skippedMeals
    );

    const remainingRelaxationDays = remainingSkipSlots / 2;

    // Each skipped slot adds 12 hours to the subscription period.
    const extendedEndDate = new Date(originalEndDate);
    extendedEndDate.setHours(
      extendedEndDate.getHours() + skippedMeals * 12
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const remainingTime = Math.max(
      0,
      Math.ceil(
        (extendedEndDate.getTime() - today.getTime()) /
          (1000 * 60 * 60 * 24)
      )
    );

    const remainingMeals = Math.max(
      0,
      subscription.totalMeals - deliveredMeals
    );

    const progress = Math.min(
      100,
      Math.round(
        (deliveredMeals / subscription.totalMeals) * 100
      )
    );

    return {
      mealsPerDay,
      durationDays,
      originalEndDate,
      extendedEndDate,
      deliveredMeals,
      skippedMeals,
      pendingMeals,
      remainingMeals,
      allowedSkipSlots,
      remainingSkipSlots,
      usedRelaxationDays,
      remainingRelaxationDays,
      remainingTime,
      progress,
    };
  }, [subscription]);

  // ====================================================
  // CALENDAR HELPERS
  // ====================================================

  const getMealForDate = (date) => {
    if (!subscription) return null;

    return subscription.meals.find(
      (meal) => meal.date === date
    );
  };

  const getMealStatus = (date, mealType) => {
    const meal = getMealForDate(date);
    return meal?.[mealType] || "pending";
  };

  const changeMonth = (direction) => {
    setCalendarDate((previous) => {
      const next = new Date(previous);
      next.setMonth(next.getMonth() + direction);
      return next;
    });
  };

  const selectedMeal = selectedDate
    ? getMealForDate(selectedDate)
    : null;

  // ====================================================
  // MEAL HISTORY
  // ====================================================

  const mealHistory = useMemo(() => {
    if (!subscription) return [];

    const history = [];

    subscription.meals.forEach((day) => {
      history.push({
        date: day.date,
        mealType: "Lunch",
        status: day.lunch,
      });

      if (subscription.frequency === "Lunch + Dinner") {
        history.push({
          date: day.date,
          mealType: "Dinner",
          status: day.dinner,
        });
      }
    });

    return history.sort((a, b) => {
      const dateDifference = b.date.localeCompare(a.date);

      if (dateDifference !== 0) return dateDifference;

      return a.mealType.localeCompare(b.mealType);
    });
  }, [subscription]);

  // ====================================================
  // ERROR STATE
  // ====================================================

  if (!subscription) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-4xl rounded-2xl border bg-white p-10 text-center shadow-sm">
          <AlertCircle className="mx-auto mb-3 text-red-500" size={42} />

          <h2 className="text-xl font-bold text-gray-800">
            Subscription not found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            The requested subscription could not be found.
          </p>

          <button
            onClick={() => navigate("/owner/subscriptions")}
            className="mt-6 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
          >
            Back to Subscriptions
          </button>
        </div>
      </div>
    );
  }

  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const calendarCells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  // ====================================================
  // UI
  // ====================================================

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/owner/subscriptions")}
              className="rounded-xl border bg-white p-2.5 text-gray-600 hover:bg-gray-100"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Subscription Details
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage customer meals and subscription activity
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                subscription.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : subscription.status === "Paused"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {subscription.status}
            </span>

            <span className="rounded-lg border bg-white px-3 py-2 text-sm font-semibold text-gray-700">
              {subscription.id}
            </span>
          </div>
        </div>

        {/* TOP SUMMARY */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Meals"
            value={subscription.totalMeals}
            subtitle={`${subscription.frequency} plan`}
            icon={<Utensils size={21} />}
            color="blue"
          />

          <StatCard
            title="Delivered Meals"
            value={stats.deliveredMeals}
            subtitle={`${stats.progress}% completed`}
            icon={<CheckCircle2 size={21} />}
            color="green"
          />

          <StatCard
            title="Remaining Meals"
            value={stats.remainingMeals}
            subtitle={`${stats.pendingMeals} pending slots`}
            icon={<Package size={21} />}
            color="purple"
          />

          <StatCard
            title="Remaining Time"
            value={`${stats.remainingTime} days`}
            subtitle={`Until ${stats.extendedEndDate.toLocaleDateString(
              "en-IN"
            )}`}
            icon={<Clock size={21} />}
            color="orange"
          />
        </div>

        {/* CUSTOMER AND SUBSCRIPTION DETAILS */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* CUSTOMER DETAILS */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold text-gray-800">
                Customer Information
              </h2>

              <UserRound className="text-green-700" size={20} />
            </div>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-700">
                {subscription.customer.name.charAt(0)}
              </div>

              <div>
                <h3 className="font-bold text-gray-800">
                  {subscription.customer.name}
                </h3>

                <p className="text-xs text-gray-500">
                  Customer
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <InfoRow
                icon={<Phone size={17} />}
                label="Phone"
                value={subscription.customer.phone}
              />

              <InfoRow
                icon={<Mail size={17} />}
                label="Email"
                value={subscription.customer.email}
              />

              <InfoRow
                icon={<MapPin size={17} />}
                label="Address"
                value={subscription.customer.address}
              />
            </div>
          </div>

          {/* SUBSCRIPTION INFORMATION */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm lg:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-bold text-gray-800">
                Plan Information
              </h2>

              <CalendarDays className="text-green-700" size={20} />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <InfoRow
                icon={<Package size={17} />}
                label="Plan Name"
                value={subscription.planName}
              />

              <InfoRow
                icon={<CalendarCheck size={17} />}
                label="Plan Type"
                value={subscription.planType}
              />

              <InfoRow
                icon={<Utensils size={17} />}
                label="Meal Frequency"
                value={subscription.frequency}
              />

              <InfoRow
                icon={<CalendarDays size={17} />}
                label="Start Date"
                value={formatDate(subscription.startDate)}
              />

              <InfoRow
                icon={<CalendarCheck size={17} />}
                label="Original End Date"
                value={stats.originalEndDate.toLocaleDateString("en-IN")}
              />

              <InfoRow
                icon={<Clock size={17} />}
                label="Extended End Date"
                value={stats.extendedEndDate.toLocaleString("en-IN")}
              />
            </div>

            <div className="mt-6 border-t pt-5">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-semibold text-gray-700">
                  Meal Consumption Progress
                </span>

                <span className="font-bold text-green-700">
                  {stats.progress}%
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{ width: `${stats.progress}%` }}
                />
              </div>

              <div className="mt-2 flex justify-between text-xs text-gray-500">
                <span>{stats.deliveredMeals} delivered</span>
                <span>{subscription.totalMeals} total meals</span>
              </div>
            </div>
          </div>
        </div>

        {/* RELAXATION SUMMARY */}
        <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
          <div className="mb-4 flex items-center gap-2">
            <RotateCcw className="text-orange-700" size={21} />

            <h2 className="font-bold text-gray-800">
              Relaxation / Skip Summary
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

            <RelaxationItem
              label="Allowed Skip Slots"
              value={`${stats.allowedSkipSlots} slots`}
            />

            <RelaxationItem
              label="Used Skip Slots"
              value={`${stats.skippedMeals} slots`}
            />

            <RelaxationItem
              label="Used Relaxation"
              value={`${stats.usedRelaxationDays} days`}
            />

            <RelaxationItem
              label="Remaining Relaxation"
              value={`${stats.remainingRelaxationDays} days`}
            />
          </div>

          <p className="mt-4 text-xs leading-5 text-orange-800">
            One skipped meal slot uses half a relaxation day. Skipping both
            Lunch and Dinner on the same date uses one full relaxation day.
            This subscription allows a maximum of{" "}
            {subscription.relaxationDays} relaxation days.
          </p>

          {stats.remainingSkipSlots === 0 && (
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-orange-100 p-3 text-xs font-semibold text-orange-800">
              <AlertCircle size={16} />
              All available skip slots have been used.
            </div>
          )}
        </div>

        {/* MEAL CALENDAR */}
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Meal Calendar
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Lunch and Dinner can be managed independently.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => changeMonth(-1)}
                className="rounded-lg border p-2 hover:bg-gray-50"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="min-w-32 text-center text-sm font-bold text-gray-700">
                {formatMonth(calendarDate)}
              </span>

              <button
                onClick={() => changeMonth(1)}
                className="rounded-lg border p-2 hover:bg-gray-50"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* LEGEND */}
          <div className="mb-5 flex flex-wrap gap-3 text-xs">
            <Legend color="bg-green-500" label="Delivered" />
            <Legend color="bg-orange-500" label="Skipped" />
            <Legend color="bg-gray-300" label="Pending" />
          </div>

          {/* CALENDAR GRID */}
          <div className="grid grid-cols-7 gap-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (day) => (
                <div
                  key={day}
                  className="py-2 text-center text-xs font-bold text-gray-500"
                >
                  {day}
                </div>
              )
            )}

            {calendarCells.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} />;
              }

              const date = formatDateKey(
                new Date(year, month, day)
              );

              const lunchStatus = getMealStatus(date, "lunch");
              const dinnerStatus = getMealStatus(date, "dinner");

              const isSelected = selectedDate === date;

              const isActiveDay =
                subscription.frequency === "Lunch + Dinner" ||
                date >= subscription.startDate;

              return (
                <div
                  key={date}
                  className={`min-h-28 rounded-xl border p-2 transition ${
                    isSelected
                      ? "border-green-600 bg-green-50 ring-1 ring-green-600"
                      : "border-gray-100 bg-gray-50"
                  }`}
                >
                  <button
                    onClick={() => setSelectedDate(date)}
                    className="mb-2 flex w-full items-center justify-between"
                  >
                    <span className="text-xs font-bold text-gray-700">
                      {day}
                    </span>

                    {isSelected && (
                      <CheckCircle2
                        size={14}
                        className="text-green-600"
                      />
                    )}
                  </button>

                  {isActiveDay && (
                    <div className="space-y-1.5">
                      <MealSlotButton
                        label="L"
                        status={lunchStatus}
                        onClick={() => setSelectedDate(date)}
                        active={isSelected}
                      />

                      {subscription.frequency === "Lunch + Dinner" && (
                        <MealSlotButton
                          label="D"
                          status={dinnerStatus}
                          onClick={() => setSelectedDate(date)}
                          active={isSelected}
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* SELECTED DATE DETAILS */}
          {selectedDate && (
            <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-gray-800">
                    {formatFullDate(selectedDate)}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Update the status of each meal separately.
                  </p>
                </div>

                <button
                  onClick={() => setSelectedDate("")}
                  className="rounded-lg border bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                <MealStatusControl
                  title="Lunch"
                  status={getMealStatus(selectedDate, "lunch")}
                  onDelivered={() =>
                    updateMealStatus(
                      selectedDate,
                      "lunch",
                      "delivered"
                    )
                  }
                  onSkipped={() =>
                    updateMealStatus(
                      selectedDate,
                      "lunch",
                      "skipped"
                    )
                  }
                  onPending={() =>
                    updateMealStatus(
                      selectedDate,
                      "lunch",
                      "pending"
                    )
                  }
                  disabled={
                    subscription.frequency !== "Lunch + Dinner" &&
                    subscription.frequency !== "Lunch"
                  }
                />

                {subscription.frequency === "Lunch + Dinner" && (
                  <MealStatusControl
                    title="Dinner"
                    status={getMealStatus(selectedDate, "dinner")}
                    onDelivered={() =>
                      updateMealStatus(
                        selectedDate,
                        "dinner",
                        "delivered"
                      )
                    }
                    onSkipped={() =>
                      updateMealStatus(
                        selectedDate,
                        "dinner",
                        "skipped"
                      )
                    }
                    onPending={() =>
                      updateMealStatus(
                        selectedDate,
                        "dinner",
                        "pending"
                      )
                    }
                  />
                )}
              </div>
            </div>
          )}
        </div>

        {/* MEAL HISTORY */}
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                Meal History
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Individual Lunch and Dinner records.
              </p>
            </div>

            <button
              onClick={() => setShowAllHistory((previous) => !previous)}
              className="rounded-lg border px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              {showAllHistory ? "Show Less" : "View All"}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b bg-gray-50 text-xs text-gray-500">
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Meal</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Relaxation Used</th>
                </tr>
              </thead>

              <tbody>
                {(showAllHistory
                  ? mealHistory
                  : mealHistory.slice(0, 6)
                ).map((item, index) => (
                  <tr
                    key={`${item.date}-${item.mealType}-${index}`}
                    className="border-b last:border-0"
                  >
                    <td className="px-4 py-3 text-gray-700">
                      {formatDate(item.date)}
                    </td>

                    <td className="px-4 py-3 font-medium text-gray-700">
                      {item.mealType}
                    </td>

                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {item.status === "skipped" ? "0.5 day" : "-"}
                    </td>
                  </tr>
                ))}

                {mealHistory.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-4 py-8 text-center text-gray-500"
                    >
                      No meal history available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAYMENT DETAILS */}
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <CreditCard className="text-green-700" size={21} />

            <h2 className="text-lg font-bold text-gray-800">
              Payment Information
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <InfoRow
              icon={<IndianRupee size={17} />}
              label="Plan Amount"
              value={`₹${subscription.price}`}
            />

            <InfoRow
              icon={<CheckCircle2 size={17} />}
              label="Payment Status"
              value={subscription.paymentStatus}
            />

            <InfoRow
              icon={<CreditCard size={17} />}
              label="Payment Method"
              value={subscription.paymentMethod}
            />

            <InfoRow
              icon={<Package size={17} />}
              label="Transaction ID"
              value={subscription.transactionId}
            />
          </div>
        </div>

        {/* FOOTER NOTE */}
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-xs leading-5 text-blue-800">
          <strong>Important:</strong> This page currently uses demo data and
          React state. Changes will reset when the page is refreshed. Connect
          the meal records and subscription calculations to your backend
          before using this for actual customer subscriptions.
        </div>
      </div>
    </div>
  );
}

// ======================================================
// REUSABLE COMPONENTS
// ======================================================

function StatCard({ title, value, subtitle, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    purple: "bg-purple-50 text-purple-700",
    orange: "bg-orange-50 text-orange-700",
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500">{title}</p>

          <h3 className="mt-2 text-2xl font-bold text-gray-800">
            {value}
          </h3>

          <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="mt-0.5 text-green-700">{icon}</div>

      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>

        <p className="mt-1 break-words text-sm font-semibold text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
}

function RelaxationItem({ label, value }) {
  return (
    <div className="rounded-xl border border-orange-100 bg-white p-3">
      <p className="text-xs text-gray-500">{label}</p>

      <p className="mt-2 text-lg font-bold text-gray-800">
        {value}
      </p>
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      <span className="text-gray-600">{label}</span>
    </div>
  );
}

function MealSlotButton({ label, status, onClick, active }) {
  const statusColors = {
    delivered: "border-green-200 bg-green-100 text-green-700",
    skipped: "border-orange-200 bg-orange-100 text-orange-700",
    pending: "border-gray-200 bg-white text-gray-500",
  };

  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-md border px-2 py-1 text-[10px] font-bold transition hover:opacity-80 ${
        statusColors[status]
      } ${active ? "ring-1 ring-green-500" : ""}`}
    >
      <span>{label}</span>

      <span>
        {status === "delivered"
          ? "✓"
          : status === "skipped"
          ? "S"
          : "—"}
      </span>
    </button>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${getStatusClasses(
        status
      )}`}
    >
      {status === "delivered" && <CheckCircle2 size={12} />}

      {status === "skipped" && <XCircle size={12} />}

      {status === "pending" && <Clock size={12} />}

      {getStatusLabel(status)}
    </span>
  );
}

function MealStatusControl({
  title,
  status,
  onDelivered,
  onSkipped,
  onPending,
}) {
  return (
    <div className="rounded-xl border bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-bold text-gray-800">{title}</h4>

        <StatusBadge status={status} />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button
          onClick={onDelivered}
          className="flex items-center justify-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700"
        >
          <CheckCircle2 size={14} />
          Delivered
        </button>

        <button
          onClick={onSkipped}
          className="flex items-center justify-center gap-1 rounded-lg bg-orange-100 px-3 py-2 text-xs font-semibold text-orange-700 hover:bg-orange-200"
        >
          <XCircle size={14} />
          Skipped
        </button>

        <button
          onClick={onPending}
          className="flex items-center justify-center gap-1 rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
        >
          <Clock size={14} />
          Pending
        </button>
      </div>

      <p className="mt-3 text-[11px] text-gray-500">
        A skipped {title.toLowerCase()} uses 0.5 relaxation day.
      </p>
    </div>
  );
}
