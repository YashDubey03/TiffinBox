
import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Utensils,
  IndianRupee,
  X,
  Leaf,
  Save,
  Trash2,
  Check,
  Clock,
  LoaderCircle,
  Pencil,
  ImagePlus,
  ChefHat,
  RefreshCw,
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

const getResponseData = (response) =>
  response?.data?.data ?? response?.data ?? {};

const getArray = (response, keys = []) => {
  const data = getResponseData(response);

  if (Array.isArray(data)) return data;

  for (const key of keys) {
    if (Array.isArray(data?.[key])) return data[key];
  }

  return [];
};

// ======================================================
// FOOD ITEM HELPERS
// ======================================================

const getFoodDetails = (item) => {
  const food = item?.foodItemId || item;

  const foodId =
    food?.foodItemId ||
    food?._id ||
    food?.id ||
    item?.foodItemId ||
    "";

  return {
    id: String(item?._id || foodId || ""),
    foodItemId:
      typeof item?.foodItemId === "object"
        ? item.foodItemId?._id
        : item?.foodItemId || foodId || null,

    name: item?.name || food?.name || "Food item",
    description: item?.description || food?.description || "",
    price: Number(item?.price ?? food?.price ?? 0),

    image:
      typeof item?.image === "string"
        ? item.image
        : item?.image?.url ||
          food?.image?.url ||
          food?.image ||
          "",

    publicId:
      item?.image?.publicId ||
      food?.image?.publicId ||
      "",

    category:
      typeof food?.categoryId === "object"
        ? food.categoryId?.name || "Uncategorized"
        : food?.categoryName || "Uncategorized",

    type: item?.foodType || food?.foodType || "veg",

    available: item?.available ?? true,

    source:
      item?.source ||
      (item?.foodItemId ? "food-management" : "custom"),

    isCustom:
      item?.source === "custom" ||
      (!item?.foodItemId && !food?._id),
  };
};

const getMenuItems = (menu) => {
  if (!Array.isArray(menu?.items)) return [];

  return menu.items.map(getFoodDetails);
};

const createEmptyForm = () => ({
  name: "",
  description: "",
  price: "",
  foodType: "veg",
  image: "",
});

const getError = (error, fallback) =>
  error?.response?.data?.message || fallback;

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function DailyMenu() {
  const shopId = localStorage.getItem("shopId");

  const today = new Date();

  const [menus, setMenus] = useState({});

  const [selectedDate, setSelectedDate] = useState(
    formatDate(today)
  );

  const [calendarDate, setCalendarDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [foodItems, setFoodItems] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [activeTab, setActiveTab] = useState("existing");

  const [selectedFoodId, setSelectedFoodId] = useState("");
  const [editingItemId, setEditingItemId] = useState("");

  const [customForm, setCustomForm] = useState(createEmptyForm());

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [savedMessage, setSavedMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // ======================================================
  // DERIVED DATA
  // ======================================================

  const monthKey = `${calendarDate.getFullYear()}-${String(
    calendarDate.getMonth() + 1
  ).padStart(2, "0")}`;

  const selectedMenu = menus[selectedDate] || {
    items: [],
    active: true,
  };

  const selectedItems = selectedMenu.items || [];

  const totalItems = selectedItems.length;

  const totalValue = selectedItems.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  const availableCount = selectedItems.filter(
    (item) => item.available
  ).length;

  const unavailableCount = totalItems - availableCount;

  // ======================================================
  // API: FETCH FOOD ITEMS
  // ======================================================

  const fetchFoodItems = async () => {
    try {
      const response = await axiosInstance.get(
        `/shop/${shopId}/food-items`
      );

      const items = getArray(response, [
        "foodItems",
        "items",
      ]);

      setFoodItems(items);

      console.log("Daily Menu Food Items:", items);
    } catch (error) {
      console.error("Food items error:", error);

      setErrorMessage(
        getError(error, "Unable to load food items.")
      );
    }
  };

  // ======================================================
  // API: FETCH MONTHLY MENUS
  // ======================================================

  const fetchMonthlyMenus = async () => {
    try {
      const response = await axiosInstance.get(
        `/shop/${shopId}/daily-menus`,
        {
          params: { month: monthKey },
        }
      );

      const records = getArray(response, [
        "menus",
        "dailyMenus",
      ]);

      const mappedMenus = {};

      records.forEach((menu) => {
        const date = menu.date
          ? String(menu.date).slice(0, 10)
          : "";

        if (!date) return;

        mappedMenus[date] = {
          ...(menus[date] || {}),
          _id: menu._id,
          items: menus[date]?.items || [],
          active: menu.active ?? true,
          itemCount:
            menu.itemCount ??
            menu.items?.length ??
            0,
        };
      });

      setMenus((previous) => ({
        ...previous,
        ...mappedMenus,
      }));

      console.log("Monthly menus:", records);
    } catch (error) {
      console.error("Monthly menus error:", error);

      setErrorMessage(
        getError(error, "Unable to load calendar menus.")
      );
    }
  };

  // ======================================================
  // API: FETCH ONE DATE MENU
  // ======================================================

  const fetchSelectedMenu = async () => {
    try {
      const response = await axiosInstance.get(
        `/shop/${shopId}/daily-menus/${selectedDate}`
      );

      let menu = getResponseData(response);

      // Supports APIs returning { menu: {...} }.
      if (menu?.menu) menu = menu.menu;

      setMenus((previous) => ({
        ...previous,
        [selectedDate]: {
          ...menu,
          items: getMenuItems(menu),
          active: menu.active ?? true,
          _id: menu._id,
        },
      }));

      console.log("Selected menu:", menu);
    } catch (error) {
      if (error.response?.status === 404) {
        setMenus((previous) => ({
          ...previous,
          [selectedDate]: {
            items: [],
            active: true,
            _id: null,
          },
        }));

        return;
      }

      console.error("Selected menu error:", error);

      setErrorMessage(
        getError(error, "Unable to load selected menu.")
      );
    }
  };

  // ======================================================
  // INITIAL LOAD
  // ======================================================

  useEffect(() => {
    if (!shopId) {
      setErrorMessage(
        "Shop ID not found. Please log in again or select your shop."
      );

      setLoading(false);
      return;
    }

    const loadData = async () => {
      setLoading(true);

      await Promise.all([
        fetchFoodItems(),
        fetchMonthlyMenus(),
      ]);

      setLoading(false);
    };

    loadData();
  }, [shopId, monthKey]);

  useEffect(() => {
    if (!shopId) return;

    fetchSelectedMenu();
  }, [shopId, selectedDate]);

  // ======================================================
  // SAVE MENU
  // ======================================================

  const saveDailyMenu = async (items, active = selectedMenu.active) => {
    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

      const payload = {
        date: selectedDate,
        items: items.map((item) => {
          const common = {
            name: item.name,
            description: item.description || "",
            price: Number(item.price || 0),

            image: {
              url: item.image || "",
              publicId: item.publicId || "",
            },

            foodType: item.type || item.foodType || "veg",
            available: item.available ?? true,
            source: item.source || "custom",
          };

          if (item.foodItemId) {
            common.foodItemId = item.foodItemId;
          }

          // Preserve embedded document ID when editing.
          if (item.id && item.id.length === 24) {
            common._id = item.id;
          }

          return common;
        }),

        active,
      };

      const existingMenu = menus[selectedDate];

      if (existingMenu?._id) {
        await axiosInstance.put(
          `/shop/${shopId}/daily-menus/${selectedDate}`,
          payload
        );
      } else {
        await axiosInstance.post(
          `/shop/${shopId}/daily-menus`,
          payload
        );
      }

      setSavedMessage("Daily menu saved successfully.");

      await fetchSelectedMenu();
      await fetchMonthlyMenus();

      console.log("Saved daily menu:", payload);

      return true;
    } catch (error) {
      console.error(
        "Save daily menu error:",
        error.response?.data || error
      );

      setErrorMessage(
        getError(error, "Unable to save daily menu.")
      );

      return false;
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // MODAL FUNCTIONS
  // ======================================================

  const openAddModal = () => {
    setModalMode("add");
    setActiveTab("existing");
    setSelectedFoodId("");
    setEditingItemId("");
    setCustomForm(createEmptyForm());

    setErrorMessage("");
    setSavedMessage("");

    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setSelectedFoodId("");
    setEditingItemId("");
    setCustomForm(createEmptyForm());
  };

  // ======================================================
  // ADD EXISTING FOOD ITEM
  // ======================================================

  const handleAddExistingItem = async (event) => {
    event.preventDefault();

    if (!selectedFoodId) {
      setErrorMessage("Please select a food item.");
      return;
    }

    const alreadyAdded = selectedItems.some(
      (item) =>
        String(item.foodItemId || item.id) ===
        String(selectedFoodId)
    );

    if (alreadyAdded) {
      setErrorMessage("This food item is already added.");
      return;
    }

    const food = foodItems.find(
      (item) => String(item._id) === String(selectedFoodId)
    );

    if (!food) {
      setErrorMessage("Selected food item was not found.");
      return;
    }

    const newItem = {
      id: "",
      foodItemId: food._id,
      name: food.name,
      description: food.description || "",
      price: Number(food.price || 0),
      image: food.image?.url || "",
      publicId: food.image?.publicId || "",
      type: food.foodType || "veg",
      available: food.isAvailable ?? true,
      source: "food-management",
      isCustom: false,
    };

    const success = await saveDailyMenu([
      ...selectedItems,
      newItem,
    ]);

    if (success) {
      closeModal();
    }
  };

  // ======================================================
  // ADD CUSTOM DAILY DISH
  // ======================================================

  const handleAddCustomItem = async (event) => {
    event.preventDefault();

    if (!customForm.name.trim()) {
      setErrorMessage("Dish name is required.");
      return;
    }

    if (
      customForm.price === "" ||
      !Number.isFinite(Number(customForm.price)) ||
      Number(customForm.price) < 1
    ) {
      setErrorMessage("Please enter a valid price.");
      return;
    }

    const newItem = {
      id: "",
      foodItemId: null,
      name: customForm.name.trim(),
      description: customForm.description.trim(),
      price: Number(customForm.price),
      image: customForm.image.trim(),
      publicId: "",
      type: customForm.foodType,
      available: true,
      source: "custom",
      isCustom: true,
    };

    const success = await saveDailyMenu([
      ...selectedItems,
      newItem,
    ]);

    if (success) {
      closeModal();
    }
  };

  // ======================================================
  // EDIT CUSTOM DISH
  // ======================================================

  const openEditCustomModal = (item) => {
    if (!item.isCustom) {
      setErrorMessage(
        "Edit this food item from Food Management."
      );
      return;
    }

    setModalMode("edit");
    setActiveTab("custom");
    setEditingItemId(item.id);

    setCustomForm({
      name: item.name,
      description: item.description || "",
      price: String(item.price),
      foodType: item.type || "veg",
      image: item.image || "",
    });

    setErrorMessage("");
    setSavedMessage("");
    setShowModal(true);
  };

  const handleUpdateCustomItem = async (event) => {
    event.preventDefault();

    if (!customForm.name.trim()) {
      setErrorMessage("Dish name is required.");
      return;
    }

    if (
      customForm.price === "" ||
      !Number.isFinite(Number(customForm.price)) ||
      Number(customForm.price) < 1
    ) {
      setErrorMessage("Please enter a valid price.");
      return;
    }

    const updatedItems = selectedItems.map((item) => {
      if (String(item.id) !== String(editingItemId)) {
        return item;
      }

      return {
        ...item,
        name: customForm.name.trim(),
        description: customForm.description.trim(),
        price: Number(customForm.price),
        image: customForm.image.trim(),
        type: customForm.foodType,
        source: "custom",
        isCustom: true,
      };
    });

    const success = await saveDailyMenu(updatedItems);

    if (success) {
      closeModal();
    }
  };

  // ======================================================
  // TOGGLE DISH AVAILABILITY
  // ======================================================

  const toggleItemAvailability = async (item) => {
    const newAvailability = !item.available;

    const updatedItems = selectedItems.map((food) =>
      String(food.id) === String(item.id)
        ? { ...food, available: newAvailability }
        : food
    );

    // Custom dishes are saved through the complete menu API.
    if (item.isCustom || !item.foodItemId) {
      await saveDailyMenu(updatedItems);
      return;
    }

    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

 
await axiosInstance.patch(
  `/shop/${shopId}/daily-menus/${selectedDate}/items/${item.id}`,
  {
    available: newAvailability,
  }
);


      setMenus((previous) => ({
        ...previous,
        [selectedDate]: {
          ...previous[selectedDate],
          items: updatedItems,
        },
      }));

      setSavedMessage("Item availability updated.");
    } catch (error) {
      console.error("Availability error:", error);

      setErrorMessage(
        getError(error, "Unable to update item availability.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // DELETE SINGLE ITEM
  // ======================================================

  const deleteItem = async (item) => {
    if (
      !window.confirm(
        `Remove "${item.name}" from ${formatDisplayDate(selectedDate)}?`
      )
    ) {
      return;
    }

    const updatedItems = selectedItems.filter(
      (food) => String(food.id) !== String(item.id)
    );

    // Custom items are removed through the full-menu update.
    if (item.isCustom || !item.foodItemId) {
      await saveDailyMenu(updatedItems);
      return;
    }

    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

    
await axiosInstance.delete(
  `/shop/${shopId}/daily-menus/${selectedDate}/items/${item.id}`
);


      setMenus((previous) => ({
        ...previous,
        [selectedDate]: {
          ...previous[selectedDate],
          items: updatedItems,
        },
      }));

      setSavedMessage("Food item removed from daily menu.");

      await fetchMonthlyMenus();
    } catch (error) {
      console.error("Delete item error:", error);

      setErrorMessage(
        getError(error, "Unable to remove food item.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // TOGGLE DAY STATUS
  // ======================================================

  const toggleDayAvailability = async () => {
    if (!selectedMenu._id) return;

    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

      const newStatus = !selectedMenu.active;

      await axiosInstance.patch(
        `/shop/${shopId}/daily-menus/${selectedDate}/status`,
        {
          active: newStatus,
        }
      );

      setMenus((previous) => ({
        ...previous,
        [selectedDate]: {
          ...previous[selectedDate],
          active: newStatus,
        },
      }));

      setSavedMessage(
        newStatus
          ? "Daily menu activated."
          : "Daily menu deactivated."
      );

      await fetchMonthlyMenus();
    } catch (error) {
      console.error("Menu status error:", error);

      setErrorMessage(
        getError(error, "Unable to update menu status.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // DELETE COMPLETE MENU
  // ======================================================

  const deleteDailyMenu = async () => {
    if (
      !window.confirm(
        `Delete the complete menu for ${formatDisplayDate(selectedDate)}?`
      )
    ) {
      return;
    }

    try {
      setSaving(true);
      setErrorMessage("");
      setSavedMessage("");

      await axiosInstance.delete(
        `/shop/${shopId}/daily-menus/${selectedDate}`
      );

      setMenus((previous) => {
        const updated = { ...previous };
        delete updated[selectedDate];
        return updated;
      });

      setSavedMessage("Complete daily menu deleted.");

      await fetchMonthlyMenus();
    } catch (error) {
      console.error("Delete menu error:", error);

      setErrorMessage(
        getError(error, "Unable to delete daily menu.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // CALENDAR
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
    const daysInMonth = new Date(year, month + 1, 0).getDate();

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
      date &&
      (menus[date]?.itemCount > 0 ||
        menus[date]?.items?.length > 0)
    );

  const refreshAll = async () => {
    setRefreshing(true);

    await Promise.all([
      fetchFoodItems(),
      fetchMonthlyMenus(),
      fetchSelectedMenu(),
    ]);

    setRefreshing(false);
  };

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center gap-3 text-gray-500">
        <LoaderCircle
          className="animate-spin"
          size={22}
        />
        Loading daily menu...
      </div>
    );
  }

  // ======================================================
  // UI
  // ======================================================

  return (
    <div className="space-y-6 pb-10">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Daily Menu Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Create, edit and manage your kitchen's menu date by date.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={refreshAll}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={openAddModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700"
          >
            <Plus size={18} />
            Add Food Item
          </button>
        </div>
      </div>

      {/* MESSAGES */}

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

      {errorMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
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
          title="Food Items"
          value={totalItems}
          icon={<Utensils size={21} />}
          color="blue"
        />

        <StatCard
          title="Available Items"
          value={availableCount}
          icon={<Leaf size={21} />}
          color="green"
        />

        <StatCard
          title="Unavailable Items"
          value={unavailableCount}
          icon={<Clock size={21} />}
          color="orange"
        />

        <StatCard
          title="Total Menu Value"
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
                Select any date to manage its menu.
              </p>
            </div>

            <CalendarDays
              className="text-green-600"
              size={23}
            />
          </div>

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
                aria-label="Previous month"
              >
                <ChevronLeft size={17} />
              </button>

              <button
                onClick={() => changeMonth(1)}
                className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50"
                aria-label="Next month"
              >
                <ChevronRight size={17} />
              </button>

            </div>
          </div>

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

          <div className="grid grid-cols-7 gap-1.5">

            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={`empty-${index}`} />;
              }

              const isSelected = date === selectedDate;

              const isToday =
                date === formatDate(new Date());

              const scheduled = hasMenu(date);

              const isInactive =
                menus[date]?.active === false;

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
                    <span
                      className={`mt-1 h-1.5 w-1.5 rounded-full ${
                        isSelected
                          ? "bg-white"
                          : isInactive
                          ? "bg-red-500"
                          : "bg-green-500"
                      }`}
                    />
                  )}

                  {isToday && !isSelected && (
                    <span className="absolute right-1 top-1 text-[8px] font-bold text-green-700">
                      TODAY
                    </span>
                  )}
                </button>
              );
            })}

          </div>

          <div className="mt-5 flex flex-wrap gap-4 border-t border-gray-100 pt-4">

            <Legend
              color="bg-green-600"
              label="Selected date"
            />

            <Legend
              color="bg-green-300"
              label="Today"
            />

            <Legend
              color="bg-green-500"
              label="Active menu"
            />

            <Legend
              color="bg-red-500"
              label="Inactive menu"
            />

          </div>

          <div className="mt-5 rounded-xl bg-gray-50 p-4">

            <p className="text-xs font-medium text-gray-500">
              SELECTED DATE
            </p>

            <h3 className="mt-1 font-bold text-gray-900">
              {formatDisplayDate(selectedDate)}
            </h3>

            <p className="mt-2 text-xs text-gray-500">
              {selectedItems.length} food items scheduled
            </p>

            <p className="mt-1 text-xs text-gray-500">
              {selectedMenu.active
                ? "Menu is active"
                : "Menu is inactive"}
            </p>

          </div>
        </div>

        {/* SELECTED DATE MENU */}

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* MENU HEADER */}

          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

            <div>

              <div className="flex flex-wrap items-center gap-2">

                <h2 className="text-lg font-bold text-gray-900">
                  Daily Menu
                </h2>

                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    selectedMenu.active
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {selectedMenu.active
                    ? "ACTIVE"
                    : "INACTIVE"}
                </span>

              </div>

              <p className="mt-1 text-sm text-gray-500">
                {formatDisplayDate(selectedDate)}
              </p>

            </div>

            <div className="flex flex-wrap gap-2">

              <button
                onClick={toggleDayAvailability}
                disabled={
                  selectedItems.length === 0 ||
                  saving ||
                  !selectedMenu._id
                }
                className={`rounded-lg px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${
                  selectedMenu.active
                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                    : "bg-green-50 text-green-700 hover:bg-green-100"
                }`}
              >
                {selectedMenu.active
                  ? "Deactivate"
                  : "Activate"}
              </button>

              <button
                onClick={openAddModal}
                className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700"
              >
                <Plus size={15} />
                Add Item
              </button>

            </div>
          </div>

          {/* ITEM HEADER */}

          <div className="flex items-center justify-between bg-gray-50 px-5 py-3">

            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Menu Items ({selectedItems.length})
            </p>

            {selectedItems.length > 0 && (
              <button
                onClick={deleteDailyMenu}
                disabled={saving}
                className="text-xs font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
              >
                Delete Entire Menu
              </button>
            )}

          </div>

          {/* ITEMS */}

          <div className="max-h-[600px] divide-y divide-gray-100 overflow-y-auto">

            {selectedItems.length > 0 ? (

              selectedItems.map((item) => (

                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                >

                  <div className="flex min-w-0 items-center gap-3">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">

                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Utensils
                          size={23}
                          className="text-gray-400"
                        />
                      )}

                    </div>

                    <div className="min-w-0">

                      <h3 className="truncate font-semibold text-gray-900">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.category}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">

                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                            item.type === "veg"
                              ? "bg-green-50 text-green-700"
                              : item.type === "egg"
                              ? "bg-yellow-50 text-yellow-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {item.type === "veg"
                            ? "Veg"
                            : item.type === "egg"
                            ? "Egg"
                            : "Non-Veg"}
                        </span>

                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                            item.available
                              ? "bg-blue-50 text-blue-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {item.available
                            ? "Available"
                            : "Unavailable"}
                        </span>

                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                            item.isCustom
                              ? "bg-purple-50 text-purple-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {item.isCustom
                            ? "Custom Dish"
                            : "Food Management"}
                        </span>

                      </div>

                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">

                    <p className="mr-1 font-bold text-gray-900">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </p>

                    <button
                      onClick={() =>
                        toggleItemAvailability(item)
                      }
                      disabled={saving}
                      title="Toggle availability"
                      className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <Clock size={16} />
                    </button>

                    {item.isCustom && (
                      <button
                        onClick={() =>
                          openEditCustomModal(item)
                        }
                        disabled={saving}
                        title="Edit custom dish"
                        className="rounded-lg border border-gray-200 p-2 text-blue-600 hover:bg-blue-50 disabled:opacity-50"
                      >
                        <Pencil size={16} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteItem(item)}
                      disabled={saving}
                      title="Remove from daily menu"
                      className="rounded-lg border border-gray-200 p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </div>

              ))

            ) : (

              <div className="px-5 py-16 text-center">

                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
                  <CalendarDays
                    size={30}
                    className="text-green-600"
                  />
                </div>

                <h3 className="font-bold text-gray-800">
                  No menu scheduled
                </h3>

                <p className="mx-auto mt-2 max-w-xs text-sm text-gray-500">
                  You haven't added any food items for this date.
                  Select existing food items or create custom dishes.
                </p>

                <button
                  onClick={openAddModal}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <Plus size={17} />
                  Create Daily Menu
                </button>

              </div>

            )}

          </div>

          {/* FOOTER */}

          <div className="flex flex-col justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center">

            <div>
              <p className="text-sm font-semibold text-gray-800">
                {selectedItems.length} items scheduled
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Menu is saved separately for this date.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <IndianRupee size={16} />
              {totalValue.toLocaleString("en-IN")}
            </div>

          </div>

        </div>

      </div>

      {/* ADD / EDIT MODAL */}

      {showModal && (

        <Modal onClose={closeModal}>

          <form
            onSubmit={
              modalMode === "edit"
                ? handleUpdateCustomItem
                : activeTab === "existing"
                ? handleAddExistingItem
                : handleAddCustomItem
            }
          >

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-gray-100 p-5">

              <div>

                <h2 className="text-lg font-bold text-gray-900">
                  {modalMode === "edit"
                    ? "Edit Custom Dish"
                    : "Add Food to Daily Menu"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Menu for {formatDisplayDate(selectedDate)}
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

            {/* TABS */}

            {modalMode === "add" && (

              <div className="grid grid-cols-2 gap-2 border-b border-gray-100 p-4">

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("existing");
                    setErrorMessage("");
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold ${
                    activeTab === "existing"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Utensils size={16} />
                  Existing Food
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("custom");
                    setErrorMessage("");
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold ${
                    activeTab === "custom"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <ChefHat size={16} />
                  Custom Dish
                </button>

              </div>

            )}

            {/* MODAL BODY */}

            <div className="max-h-[65vh] space-y-4 overflow-y-auto p-5">

              {/* EXISTING FOOD */}

              {activeTab === "existing" &&
                modalMode === "add" && (

                <>

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Select Existing Food Item *
                    </label>

                    <select
                      required
                      value={selectedFoodId}
                      onChange={(event) =>
                        setSelectedFoodId(event.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500"
                    >

                      <option value="">
                        Select food item
                      </option>

                      {foodItems.map((food) => {

                        const alreadyAdded = selectedItems.some(
                          (item) =>
                            String(
                              item.foodItemId || item.id
                            ) === String(food._id)
                        );

                        return (
                          <option
                            key={food._id}
                            value={food._id}
                            disabled={
                              alreadyAdded ||
                              food.isAvailable === false
                            }
                          >
                            {food.name} — ₹{food.price}
                            {alreadyAdded
                              ? " (Already added)"
                              : food.isAvailable === false
                              ? " (Unavailable in Food Management)"
                              : ""}
                          </option>
                        );
                      })}

                    </select>

                    {foodItems.length === 0 && (
                      <p className="mt-2 text-xs text-red-600">
                        No food items found. Add items in Food Management first.
                      </p>
                    )}

                  </div>

                  {selectedFoodId && (() => {

                    const food = foodItems.find(
                      (item) =>
                        String(item._id) === String(selectedFoodId)
                    );

                    if (!food) return null;

                    return (

                      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">

                            {food.image?.url ? (
                              <img
                                src={food.image.url}
                                alt={food.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Utensils
                                size={23}
                                className="text-gray-400"
                              />
                            )}

                          </div>

                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {food.name}
                            </h3>

                            <p className="mt-1 text-sm font-bold text-green-700">
                              ₹{food.price}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {food.description || "No description"}
                            </p>
                          </div>

                        </div>

                      </div>

                    );
                  })()}

                  <p className="text-xs text-gray-500">
                    Existing food details are copied into this date's
                    menu. Editing the original Food Management item
                    will not change this menu snapshot.
                  </p>

                </>

              )}

              {/* CUSTOM FOOD FORM */}

              {activeTab === "custom" && (

                <>

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Dish Name *
                    </label>

                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={customForm.name}
                      onChange={(event) =>
                        setCustomForm((previous) => ({
                          ...previous,
                          name: event.target.value,
                        }))
                      }
                      placeholder="Example: Special Paneer Thali"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />

                  </div>

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Description
                    </label>

                    <textarea
                      rows={3}
                      maxLength={500}
                      value={customForm.description}
                      onChange={(event) =>
                        setCustomForm((previous) => ({
                          ...previous,
                          description: event.target.value,
                        }))
                      }
                      placeholder="Describe today's special dish..."
                      className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />

                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div>

                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Price (₹) *
                      </label>

                      <div className="relative">

                        <IndianRupee
                          size={16}
                          className="absolute left-3 top-3.5 text-gray-400"
                        />

                        <input
                          type="number"
                          required
                          min="1"
                          step="0.01"
                          value={customForm.price}
                          onChange={(event) =>
                            setCustomForm((previous) => ({
                              ...previous,
                              price: event.target.value,
                            }))
                          }
                          placeholder="150"
                          className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-3 text-sm outline-none focus:border-green-500"
                        />

                      </div>

                    </div>

                    <div>

                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Food Type *
                      </label>

                      <select
                        value={customForm.foodType}
                        onChange={(event) =>
                          setCustomForm((previous) => ({
                            ...previous,
                            foodType: event.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-green-500"
                      >
                        <option value="veg">Vegetarian</option>
                        <option value="non-veg">Non-Vegetarian</option>
                        <option value="egg">Egg</option>
                      </select>

                    </div>

                  </div>

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Image URL
                    </label>

                    <div className="relative">

                      <ImagePlus
                        size={17}
                        className="absolute left-3 top-3.5 text-gray-400"
                      />

                      <input
                        type="url"
                        value={customForm.image}
                        onChange={(event) =>
                          setCustomForm((previous) => ({
                            ...previous,
                            image: event.target.value,
                          }))
                        }
                        placeholder="https://example.com/dish.jpg"
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-green-500"
                      />

                    </div>

                    {customForm.image && (
                      <div className="mt-3 h-36 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">

                        <img
                          src={customForm.image}
                          alt="Dish preview"
                          className="h-full w-full object-cover"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />

                      </div>
                    )}

                    <p className="mt-2 text-xs text-gray-500">
                      Optional. You can add a hosted image URL.
                    </p>

                  </div>

                  <div className="rounded-xl border border-purple-100 bg-purple-50 p-3">

                    <p className="text-xs font-semibold text-purple-800">
                      Date-specific custom dish
                    </p>

                    <p className="mt-1 text-xs text-purple-700">
                      This dish will be saved only in the menu for{" "}
                      {formatDisplayDate(selectedDate)}. It will not
                      be added to your permanent Food Management list.
                    </p>

                  </div>

                </>

              )}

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
                disabled={
                  saving ||
                  (modalMode === "add" &&
                    activeTab === "existing" &&
                    !selectedFoodId)
                }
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
                  ? "Update Dish"
                  : "Add to Menu"}

              </button>

            </div>

          </form>

        </Modal>

      )}

    </div>
  );
}

// ======================================================
// MODAL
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
          <p className="text-sm text-gray-500">
            {title}
          </p>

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
