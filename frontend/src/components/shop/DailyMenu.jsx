import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Utensils,
  IndianRupee,
  X,
  Save,
  Trash2,
  Check,
  Clock,
  LoaderCircle,
  Pencil,
  RefreshCw,
  ChefHat,
  Power,
  CalendarCheck,
  AlertCircle,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

// ======================================================
// DATE HELPERS
// ======================================================

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const parseDate = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const formatDisplayDate = (value) =>
  parseDate(value).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const getError = (error, fallback) =>
  error?.response?.data?.message ||
  error?.message ||
  fallback;

const extractResponseData = (response) => {
  const body = response?.data;

  if (body?.data !== undefined) return body.data;

  return body || {};
};

const extractMenuArray = (response) => {
  const data = extractResponseData(response);

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.menus)) return data.menus;
  if (Array.isArray(data?.dailyMenus)) return data.dailyMenus;

  return [];
};

const extractSingleMenu = (response) => {
  let data = extractResponseData(response);

  if (data?.menu !== undefined) data = data.menu;
  if (data?.dailyMenu !== undefined) data = data.dailyMenu;

  return data;
};

// ======================================================
// MENU HELPERS
// ======================================================

const normalizeMenu = (menu) => {
  if (!menu || typeof menu !== "object") return null;

  return {
    ...menu,
    dishes: Array.isArray(menu.dishes)
      ? menu.dishes
          .map((dish) =>
            typeof dish === "string" ? dish : dish?.name || ""
          )
          .filter(Boolean)
      : [],
    price: Number(menu.price || 0),
    isActive: menu.isActive ?? true,
    image:
      typeof menu.image === "string"
        ? { url: menu.image, publicId: "" }
        : menu.image || { url: "", publicId: "" },
  };
};

const createEmptyForm = (mealType = "lunch") => ({
  menuName:
    mealType === "lunch"
      ? "Regular Lunch Tiffin"
      : "Regular Dinner Tiffin",
  description: "",
  dishes: [""],
  price: "",
  image: "",
});

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function DailyMenu() {
  const shopId = localStorage.getItem("shopId");

  const today = new Date();

  const [menus, setMenus] = useState({});
  const [selectedDate, setSelectedDate] = useState(formatDate(today));

  const [calendarDate, setCalendarDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedMealType, setSelectedMealType] = useState("lunch");

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");

  const [form, setForm] = useState(createEmptyForm("lunch"));

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  // ======================================================
  // DERIVED DATA
  // ======================================================

  const monthKey = `${calendarDate.getFullYear()}-${String(
    calendarDate.getMonth() + 1
  ).padStart(2, "0")}`;

  const selectedMenu = menus[selectedDate]?.[selectedMealType] || null;

  const selectedItems = selectedMenu?.dishes || [];

  const totalItems = selectedItems.length;

  const allMenus = Object.values(menus).flatMap((day) =>
    [day?.lunch, day?.dinner].filter(Boolean)
  );

  const activeMenus = allMenus.filter((menu) => menu.isActive).length;

  const inactiveMenus = allMenus.filter(
    (menu) => !menu.isActive
  ).length;

  const totalValue = Number(selectedMenu?.price || 0);

  // ======================================================
  // FETCH MONTHLY MENUS
  // GET /shop/:shopId/daily-menus?month=YYYY-MM
  // ======================================================

  const fetchMonthlyMenus = useCallback(async () => {
    if (!shopId) return;

    try {
      const response = await axiosInstance.get(
        `/shop/${shopId}/daily-menus`,
        {
          params: { month: monthKey },
        }
      );

      const records = extractMenuArray(response);
      const mappedMenus = {};

      records.forEach((record) => {
        if (!record?.date) return;

        const date = String(record.date).slice(0, 10);
        const mealType = record.mealType;

        if (!["lunch", "dinner"].includes(mealType)) return;

        if (!mappedMenus[date]) {
          mappedMenus[date] = {
            lunch: null,
            dinner: null,
          };
        }

        mappedMenus[date][mealType] = normalizeMenu(record);
      });

      setMenus((previous) => {
        const updated = { ...previous };

        Object.keys(updated).forEach((date) => {
          if (date.startsWith(monthKey)) {
            delete updated[date];
          }
        });

        return {
          ...updated,
          ...mappedMenus,
        };
      });

      console.log("Monthly daily menus:", records);
    } catch (error) {
      console.error(
        "Monthly menus error:",
        error.response?.data || error
      );

      setErrorMessage(
        getError(error, "Unable to load monthly menus.")
      );
    }
  }, [shopId, monthKey]);

  // ======================================================
  // FETCH SELECTED DATE + MEAL MENU
  // GET /shop/:shopId/daily-menus/:date/:mealType
  // ======================================================

  const fetchSelectedMenu = useCallback(async () => {
    if (!shopId || !selectedDate || !selectedMealType) return;

    try {
      const response = await axiosInstance.get(
        `/shop/${shopId}/daily-menus/${selectedDate}/${selectedMealType}`
      );

      const menu = normalizeMenu(extractSingleMenu(response));

      setMenus((previous) => ({
        ...previous,
        [selectedDate]: {
          lunch: previous[selectedDate]?.lunch || null,
          dinner: previous[selectedDate]?.dinner || null,
          [selectedMealType]: menu,
        },
      }));

      console.log("Selected menu:", menu);
    } catch (error) {
      if (error.response?.status === 404) {
        setMenus((previous) => ({
          ...previous,
          [selectedDate]: {
            lunch: previous[selectedDate]?.lunch || null,
            dinner: previous[selectedDate]?.dinner || null,
            [selectedMealType]: null,
          },
        }));

        return;
      }

      console.error(
        "Selected menu error:",
        error.response?.data || error
      );

      setErrorMessage(
        getError(error, "Unable to load selected menu.")
      );
    }
  }, [shopId, selectedDate, selectedMealType]);

  // ======================================================
  // INITIAL LOAD AND MONTH CHANGE
  // ======================================================

  useEffect(() => {
    if (!shopId) {
      setErrorMessage(
        "Shop ID not found. Please log in again or select your shop."
      );

      setLoading(false);
      return;
    }

    let cancelled = false;

    const loadMenus = async () => {
      setLoading(true);
      await fetchMonthlyMenus();

      if (!cancelled) {
        setLoading(false);
      }
    };

    loadMenus();

    return () => {
      cancelled = true;
    };
  }, [shopId, fetchMonthlyMenus]);

  // ======================================================
  // SELECTED DATE OR MEAL CHANGE
  // ======================================================

  useEffect(() => {
    if (!shopId) return;

    fetchSelectedMenu();
  }, [shopId, fetchSelectedMenu]);

  // ======================================================
  // REFRESH
  // ======================================================

  const refreshAll = async () => {
    if (!shopId) return;

    setRefreshing(true);
    setErrorMessage("");
    setSavedMessage("");

    try {
      await fetchMonthlyMenus();
      await fetchSelectedMenu();
    } finally {
      setRefreshing(false);
    }
  };

  // ======================================================
  // MEAL TYPE SELECTION
  // ======================================================

  const handleMealTypeChange = (mealType) => {
    setSelectedMealType(mealType);
    setErrorMessage("");
    setSavedMessage("");
  };

  // ======================================================
  // MODAL HANDLERS
  // ======================================================

  const openAddModal = () => {
    if (selectedMenu?._id) {
      setErrorMessage(
        `A ${selectedMealType} menu already exists for this date. Please edit the existing menu.`
      );
      return;
    }

    setModalMode("add");
    setForm(createEmptyForm(selectedMealType));
    setErrorMessage("");
    setSavedMessage("");
    setShowModal(true);
  };

  const openEditModal = () => {
    if (!selectedMenu) return;

    setModalMode("edit");

    setForm({
      menuName: selectedMenu.menuName || "",
      description: selectedMenu.description || "",
      dishes:
        selectedMenu.dishes?.length > 0
          ? [...selectedMenu.dishes]
          : [""],
      price: String(selectedMenu.price || ""),
      image: selectedMenu.image?.url || "",
    });

    setErrorMessage("");
    setSavedMessage("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setForm(createEmptyForm(selectedMealType));
  };

  // ======================================================
  // DISH FORM HANDLERS
  // ======================================================

  const addDishField = () => {
    setForm((previous) => ({
      ...previous,
      dishes: [...previous.dishes, ""],
    }));
  };

  const updateDishField = (index, value) => {
    setForm((previous) => ({
      ...previous,
      dishes: previous.dishes.map((dish, i) =>
        i === index ? value : dish
      ),
    }));
  };

  const removeDishField = (index) => {
    setForm((previous) => ({
      ...previous,
      dishes:
        previous.dishes.length === 1
          ? [""]
          : previous.dishes.filter((_, i) => i !== index),
    }));
  };

  // ======================================================
  // SAVE MENU
  // POST /shop/:shopId/daily-menus
  // PUT /shop/:shopId/daily-menus/:date/:mealType
  // ======================================================

  const saveDailyMenu = async (event) => {
    event.preventDefault();

    if (!shopId) {
      setErrorMessage("Shop ID not found. Please log in again.");
      return;
    }

    if (!form.menuName.trim()) {
      setErrorMessage("Please enter a menu name.");
      return;
    }

    const dishes = form.dishes
      .map((dish) => dish.trim())
      .filter(Boolean);

    if (dishes.length === 0) {
      setErrorMessage("Please add at least one dish.");
      return;
    }

    if (
      form.price === "" ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) < 1
    ) {
      setErrorMessage("Please enter a valid tiffin price.");
      return;
    }

    const payload = {
      date: selectedDate,
      mealType: selectedMealType,
      menuName: form.menuName.trim(),
      description: form.description.trim(),
      dishes: dishes.map((name) => ({ name })),
      price: Number(form.price),
      image: {
        url: form.image.trim(),
        publicId: "",
      },
    };

    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

      console.log("Sending daily menu payload:", payload);

      let response;

      if (modalMode === "edit") {
        response = await axiosInstance.put(
          `/shop/${shopId}/daily-menus/${selectedDate}/${selectedMealType}`,
          payload
        );
      } else {
        response = await axiosInstance.post(
          `/shop/${shopId}/daily-menus`,
          payload
        );
      }

      console.log("Save menu response:", response.data);

      setSavedMessage(
        modalMode === "edit"
          ? `${selectedMealType} menu updated successfully.`
          : `${selectedMealType} menu created successfully.`
      );

      setShowModal(false);
      setForm(createEmptyForm(selectedMealType));

      await fetchMonthlyMenus();
      await fetchSelectedMenu();
    } catch (error) {
      console.error(
        "Save daily menu error:",
        error.response?.data || error
      );

      setErrorMessage(
        getError(error, "Unable to save daily menu.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // ACTIVATE / DEACTIVATE MENU
  // PATCH /shop/:shopId/daily-menus/:date/:mealType/status
  // ======================================================

  const toggleMenuStatus = async () => {
    if (!selectedMenu?._id || !shopId) return;

    const newStatus = !selectedMenu.isActive;

    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

      const response = await axiosInstance.patch(
        `/shop/${shopId}/daily-menus/${selectedDate}/${selectedMealType}/status`,
        {
          isActive: newStatus,
        }
      );

      console.log("Menu status response:", response.data);

      setSavedMessage(
        newStatus
          ? `${selectedMealType} menu activated successfully.`
          : `${selectedMealType} menu deactivated successfully.`
      );

      await fetchMonthlyMenus();
      await fetchSelectedMenu();
    } catch (error) {
      console.error(
        "Menu status error:",
        error.response?.data || error
      );

      setErrorMessage(
        getError(error, "Unable to update menu status.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // DELETE MENU
  // DELETE /shop/:shopId/daily-menus/:date/:mealType
  // ======================================================

  const deleteDailyMenu = async () => {
    if (!selectedMenu?._id || !shopId) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete the ${selectedMealType} menu for ${formatDisplayDate(selectedDate)}?`
    );

    if (!confirmed) return;

    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

      const response = await axiosInstance.delete(
        `/shop/${shopId}/daily-menus/${selectedDate}/${selectedMealType}`
      );

      console.log("Delete menu response:", response.data);

      setMenus((previous) => ({
        ...previous,
        [selectedDate]: {
          lunch: previous[selectedDate]?.lunch || null,
          dinner: previous[selectedDate]?.dinner || null,
          [selectedMealType]: null,
        },
      }));

      setSavedMessage(
        `${selectedMealType} menu deleted successfully.`
      );
    } catch (error) {
      console.error(
        "Delete menu error:",
        error.response?.data || error
      );

      setErrorMessage(
        getError(error, "Unable to delete daily menu.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // CALENDAR HELPERS
  // ======================================================

  const changeMonth = (direction) => {
    setCalendarDate(
      new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() + direction,
        1
      )
    );
  };

  const calendarDays = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(
      year,
      month + 1,
      0
    ).getDate();

    const mondayOffset = (firstDay + 6) % 7;

    const cells = [];

    for (let i = 0; i < mondayOffset; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(formatDate(new Date(year, month, day)));
    }

    return cells;
  }, [calendarDate]);

  const goToToday = () => {
    const currentDate = new Date();

    setSelectedDate(formatDate(currentDate));

    setCalendarDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1
      )
    );
  };

  const hasMenu = (date) =>
    Boolean(
      menus[date]?.lunch?._id ||
      menus[date]?.dinner?._id
    );

  // ======================================================
  // LOADING STATE
  // ======================================================

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center gap-3 text-gray-500">
        <LoaderCircle size={22} className="animate-spin" />
        Loading daily menus...
      </div>
    );
  }

  // ======================================================
  // MAIN UI
  // ======================================================

  return (
    <div className="space-y-6 pb-10">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Daily Tiffin Menu
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create and manage date-wise lunch and dinner menus for your customers.
          </p>
        </div>

        <button
          onClick={refreshAll}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* SUCCESS MESSAGE */}

      {savedMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <Check size={17} />
          {savedMessage}

          <button
            onClick={() => setSavedMessage("")}
            className="ml-auto"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ERROR MESSAGE */}

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={17} />
          {errorMessage}

          <button
            onClick={() => setErrorMessage("")}
            className="ml-auto"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* STATISTICS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Selected Menu Dishes"
          value={totalItems}
          icon={<Utensils size={21} />}
          color="blue"
        />

        <StatCard
          title="Active Meal Menus"
          value={activeMenus}
          icon={<CalendarCheck size={21} />}
          color="green"
        />

        <StatCard
          title="Inactive Meal Menus"
          value={inactiveMenus}
          icon={<Clock size={21} />}
          color="orange"
        />

        <StatCard
          title="Selected Tiffin Price"
          value={`₹${totalValue.toLocaleString("en-IN")}`}
          icon={<IndianRupee size={21} />}
          color="purple"
        />
      </div>

      {/* MAIN LAYOUT */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_1.35fr]">
        {/* CALENDAR */}

        <div className="h-fit rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                Menu Calendar
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Select a date to view its tiffin menus.
              </p>
            </div>

            <CalendarDays
              className="text-green-600"
              size={23}
            />
          </div>

          {/* CALENDAR NAVIGATION */}

          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-900">
              {calendarDate.toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric",
              })}
            </h3>

            <div className="flex items-center gap-2">
              <button
                onClick={goToToday}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
              >
                Today
              </button>

              <button
                onClick={() => changeMonth(-1)}
                className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50"
              >
                <ChevronLeft size={17} />
              </button>

              <button
                onClick={() => changeMonth(1)}
                className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>

          {/* WEEK DAYS */}

          <div className="mb-2 grid grid-cols-7 text-center">
            {[
              "Mon",
              "Tue",
              "Wed",
              "Thu",
              "Fri",
              "Sat",
              "Sun",
            ].map((day) => (
              <div
                key={day}
                className="py-2 text-xs font-semibold text-gray-400"
              >
                {day}
              </div>
            ))}
          </div>

          {/* CALENDAR DATES */}

          <div className="grid grid-cols-7 gap-1.5">
            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={`empty-${index}`} />;
              }

              const isSelected = date === selectedDate;
              const isToday = date === formatDate(new Date());

              const lunchMenu = menus[date]?.lunch;
              const dinnerMenu = menus[date]?.dinner;

              const scheduled = hasMenu(date);

              const hasActiveMenu =
                lunchMenu?.isActive || dinnerMenu?.isActive;

              const isInactive =
                scheduled && !hasActiveMenu;

              return (
                <button
                  key={date}
                  onClick={() => {
                    setSelectedDate(date);
                    setSavedMessage("");
                    setErrorMessage("");
                  }}
                  className={`relative flex min-h-[65px] flex-col items-center justify-center rounded-xl border text-sm transition ${
                    isSelected
                      ? "border-green-600 bg-green-600 text-white"
                      : isToday
                      ? "border-green-300 bg-green-50 text-green-800"
                      : "border-transparent text-gray-700 hover:border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-semibold">
                    {parseDate(date).getDate()}
                  </span>

                  {scheduled && (
                    <span className="mt-1 flex items-center gap-1">
                      {lunchMenu && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected
                              ? "bg-white"
                              : lunchMenu.isActive
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        />
                      )}

                      {dinnerMenu && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSelected
                              ? "bg-white"
                              : dinnerMenu.isActive
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        />
                      )}
                    </span>
                  )}

                  {isToday && !isSelected && (
                    <span className="absolute right-1 top-1 text-[8px] font-bold text-green-700">
                      TODAY
                    </span>
                  )}

                  {isInactive && !isSelected && (
                    <span className="sr-only">
                      Inactive menu
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* CALENDAR LEGEND */}

          <div className="mt-5 flex flex-wrap gap-4 border-t border-gray-100 pt-4">
            <Legend color="bg-green-600" label="Selected date" />
            <Legend color="bg-green-300" label="Today" />
            <Legend color="bg-green-500" label="Active menu" />
            <Legend color="bg-red-500" label="Inactive menu" />
          </div>

          {/* SELECTED DATE SUMMARY */}

          <div className="mt-5 rounded-xl bg-gray-50 p-4">
            <p className="text-xs font-medium text-gray-500">
              SELECTED DATE
            </p>

            <h3 className="mt-1 font-bold text-gray-900">
              {formatDisplayDate(selectedDate)}
            </h3>

            <p className="mt-2 text-xs text-gray-500">
              {menus[selectedDate]?.lunch ? "Lunch ✓" : "Lunch —"}
              {" · "}
              {menus[selectedDate]?.dinner ? "Dinner ✓" : "Dinner —"}
            </p>
          </div>
        </div>

        {/* SELECTED DATE MENU */}

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* MENU HEADER */}

          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div className="flex-1">
              {/* LUNCH / DINNER SELECTOR */}

              <div className="mb-3 inline-flex rounded-xl bg-gray-100 p-1">
                <button
                  type="button"
                  onClick={() => handleMealTypeChange("lunch")}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    selectedMealType === "lunch"
                      ? "bg-white text-green-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  ☀️ Lunch
                </button>

                <button
                  type="button"
                  onClick={() => handleMealTypeChange("dinner")}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    selectedMealType === "dinner"
                      ? "bg-white text-green-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  🌙 Dinner
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900">
                  {selectedMealType === "lunch"
                    ? "Lunch Tiffin Menu"
                    : "Dinner Tiffin Menu"}
                </h2>

                {selectedMenu && (
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      selectedMenu.isActive
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {selectedMenu.isActive ? "ACTIVE" : "INACTIVE"}
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-gray-500">
                {formatDisplayDate(selectedDate)}
              </p>
            </div>

            {/* MENU ACTIONS */}

            {selectedMenu && (
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={toggleMenuStatus}
                  disabled={saving}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
                    selectedMenu.isActive
                      ? "bg-red-50 text-red-600 hover:bg-red-100"
                      : "bg-green-50 text-green-700 hover:bg-green-100"
                  }`}
                >
                  <Power size={14} />

                  {selectedMenu.isActive
                    ? "Deactivate"
                    : "Activate"}
                </button>

                <button
                  onClick={openEditModal}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                >
                  <Pencil size={14} />
                  Edit Menu
                </button>
              </div>
            )}
          </div>

          {/* MENU CONTENT */}

          {selectedMenu ? (
            <>
              <div className="p-5">
                {/* MENU IMAGE */}

                {selectedMenu.image?.url && (
                  <div className="mb-5 h-48 overflow-hidden rounded-xl bg-gray-100">
                    <img
                      src={selectedMenu.image.url}
                      alt={selectedMenu.menuName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                {/* MENU NAME */}

                <div className="mb-5">
                  <h3 className="text-xl font-bold text-gray-900">
                    {selectedMenu.menuName}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {selectedMenu.description ||
                      "Freshly prepared homemade tiffin."}
                  </p>
                </div>

                {/* DISHES */}

                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">
                    Tiffin Items ({totalItems})
                  </h3>

                  <span className="text-xs text-gray-400">
                    Complete meal
                  </span>
                </div>

                <div className="space-y-3">
                  {selectedItems.map((dish, index) => (
                    <div
                      key={`${dish}-${index}`}
                      className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700">
                        <Utensils size={17} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-gray-800">
                          {dish}
                        </p>
                      </div>

                      <Check
                        size={17}
                        className="shrink-0 text-green-600"
                      />
                    </div>
                  ))}
                </div>

                {/* PRICE */}

                <div className="mt-6 flex items-center justify-between rounded-xl bg-green-50 p-4">
                  <div>
                    <p className="text-xs font-medium text-green-700">
                      COMPLETE TIFFIN PRICE
                    </p>

                    <p className="mt-1 text-xs text-green-600">
                      All listed dishes included
                    </p>
                  </div>

                  <h3 className="flex items-center text-2xl font-bold text-green-700">
                    <IndianRupee size={20} />
                    {Number(selectedMenu.price).toLocaleString("en-IN")}
                  </h3>
                </div>
              </div>

              {/* MENU FOOTER */}

              <div className="flex flex-col justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {totalItems} dishes in this menu
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    This menu is saved for this date and meal only.
                  </p>
                </div>

                <button
                  onClick={deleteDailyMenu}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={15} />
                  Delete Menu
                </button>
              </div>
            </>
          ) : (
            /* EMPTY STATE */

            <div className="px-5 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
                <ChefHat size={30} className="text-green-600" />
              </div>

              <h3 className="font-bold text-gray-800">
                No {selectedMealType === "lunch" ? "Lunch" : "Dinner"} Menu Created
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                There is no {selectedMealType} menu scheduled for this date.
                Create a {selectedMealType} tiffin menu by adding dishes
                and setting the complete meal price.
              </p>

              <button
                onClick={openAddModal}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                <Plus size={17} />

                Create{" "}
                {selectedMealType === "lunch" ? "Lunch" : "Dinner"} Menu
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CREATE / EDIT MENU MODAL */}

      {showModal && (
        <Modal onClose={closeModal}>
          <form onSubmit={saveDailyMenu}>
            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {modalMode === "edit" ? "Edit" : "Create"}{" "}
                  {selectedMealType === "lunch" ? "Lunch" : "Dinner"}{" "}
                  Tiffin Menu
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {formatDisplayDate(selectedDate)}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* MODAL BODY */}

            <div className="max-h-[65vh] space-y-5 overflow-y-auto p-5">
              {/* MENU NAME */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Menu Name *
                </label>

                <input
                  type="text"
                  required
                  maxLength={100}
                  value={form.menuName}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      menuName: event.target.value,
                    }))
                  }
                  placeholder="Example: Regular Lunch Tiffin"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {/* DESCRIPTION */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Description
                </label>

                <textarea
                  rows={3}
                  maxLength={500}
                  value={form.description}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Describe today's tiffin..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {/* DISHES */}

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700">
                      Tiffin Dishes *
                    </label>

                    <p className="mt-1 text-xs text-gray-500">
                      Add all dishes included in this tiffin.
                    </p>
                  </div>

                  <span className="rounded-lg bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
                    {form.dishes.filter((dish) => dish.trim()).length} Dishes
                  </span>
                </div>

                <div className="space-y-3">
                  {form.dishes.map((dish, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-sm font-bold text-gray-500">
                        {index + 1}
                      </div>

                      <input
                        type="text"
                        maxLength={100}
                        value={dish}
                        onChange={(event) =>
                          updateDishField(index, event.target.value)
                        }
                        placeholder={`Dish ${index + 1}, e.g. Dal Tadka`}
                        className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                      />

                      <button
                        type="button"
                        onClick={() => removeDishField(index)}
                        disabled={form.dishes.length === 1}
                        className="rounded-lg border border-gray-200 p-2.5 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                        title="Remove dish"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addDishField}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dashed border-green-300 px-4 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50"
                >
                  <Plus size={16} />
                  Add Another Dish
                </button>
              </div>

              {/* PRICE */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Complete Tiffin Price (₹) *
                </label>

                <div className="relative">
                  <IndianRupee
                    size={17}
                    className="absolute left-3 top-3.5 text-gray-400"
                  />

                  <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    value={form.price}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        price: event.target.value,
                      }))
                    }
                    placeholder="100"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500"
                  />
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  This is the total price for the complete tiffin,
                  not the individual dish price.
                </p>
              </div>

  

              {/* INFORMATION */}

              <div className="rounded-xl border border-green-100 bg-green-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-green-800">
                  <CalendarDays size={17} />
                  Date-specific {selectedMealType} tiffin menu
                </div>

                <p className="mt-2 text-xs leading-5 text-green-700">
                  This {selectedMealType} menu will be available for{" "}
                  {formatDisplayDate(selectedDate)} only. Lunch and dinner
                  menus are managed separately.
                </p>
              </div>
            </div>

            {/* MODAL FOOTER */}

            <div className="flex justify-end gap-2 border-t border-gray-100 p-5">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <LoaderCircle
                    size={16}
                    className="animate-spin"
                  />
                ) : (
                  <Save size={16} />
                )}

                {modalMode === "edit"
                  ? "Update Menu"
                  : "Save Daily Menu"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

// ======================================================
// MODAL COMPONENT
// ======================================================

function Modal({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        {children}
      </div>
    </div>
  );
}

// ======================================================
// STAT CARD
// ======================================================

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h2>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// ======================================================
// CALENDAR LEGEND
// ======================================================

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2 text-xs text-gray-500">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </div>
  );
}