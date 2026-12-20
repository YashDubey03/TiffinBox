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
  Pencil,
  Trash2,
  Check,
  Clock,
  ImagePlus,
} from "lucide-react";

const STORAGE_KEY = "tiffinbox_daily_menus";
const today = new Date();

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

const createEmptyForm = () => ({
  id: null,
  name: "",
  category: "",
  price: "",
  type: "Veg",
  description: "",
  image: "",
  available: true,
});

const categories = [
  "Breakfast",
  "North Indian",
  "South Indian",
  "Thali",
  "Healthy Meals",
  "Snacks",
  "Desserts",
  "Beverages",
  "Other",
];

export default function DailyMenu() {
  const [menus, setMenus] = useState({});
  const [selectedDate, setSelectedDate] = useState(formatDate(today));
  const [calendarDate, setCalendarDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(createEmptyForm());
  const [savedMessage, setSavedMessage] = useState("");

  // Load menus from browser storage.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setMenus(JSON.parse(saved));
    } catch (error) {
      console.error("Unable to load daily menus:", error);
    }
  }, []);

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

  // Save the entire menu object.
  const saveMenus = (updatedMenus) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedMenus)
      );

      setMenus(updatedMenus);
      setSavedMessage("Changes saved successfully.");

      console.log("Updated Daily Menus:", updatedMenus);
    } catch (error) {
      console.error("Unable to save daily menus:", error);
      alert("Unable to save menu. Browser storage may be full.");
    }
  };

  // Update only the selected date.
  const updateSelectedMenu = (updatedMenu) => {
    saveMenus({
      ...menus,
      [selectedDate]: {
        ...selectedMenu,
        ...updatedMenu,
      },
    });
  };

  const openAddModal = () => {
    setEditingItem(null);
    setForm(createEmptyForm());
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item.id);
    setForm({ ...item });
    setShowModal(true);
  };

  // Handle food image upload.
  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be below 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Add or update a food item.
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter food name.");
      return;
    }

    if (!form.category) {
      alert("Please select a category.");
      return;
    }

    if (!form.price || Number(form.price) <= 0) {
      alert("Please enter a valid price.");
      return;
    }

    const foodItem = {
      ...form,
      id: editingItem || Date.now(),
      name: form.name.trim(),
      price: Number(form.price),
    };

    const existingItems = selectedMenu.items || [];

    const updatedItems = editingItem
      ? existingItems.map((item) =>
          item.id === editingItem ? foodItem : item
        )
      : [...existingItems, foodItem];

    updateSelectedMenu({
      items: updatedItems,
    });

    console.log(
      editingItem ? "Updated Food Item:" : "Added Food Item:",
      foodItem
    );

    setShowModal(false);
    setForm(createEmptyForm());
    setEditingItem(null);
  };

  // Delete an individual food item.
  const deleteItem = (id) => {
    if (!window.confirm("Delete this food item?")) return;

    updateSelectedMenu({
      items: selectedItems.filter((item) => item.id !== id),
    });
  };

  // Change food availability.
  const toggleItemAvailability = (id) => {
    const updatedItems = selectedItems.map((item) =>
      item.id === id
        ? { ...item, available: !item.available }
        : item
    );

    updateSelectedMenu({ items: updatedItems });
  };

  // Activate or deactivate the selected date.
  const toggleDayAvailability = () => {
    updateSelectedMenu({
      active: !selectedMenu.active,
    });
  };

  // Delete the complete date's menu.
  const deleteDailyMenu = () => {
    if (
      !window.confirm(
        `Delete the complete menu for ${formatDisplayDate(selectedDate)}?`
      )
    )
      return;

    const updatedMenus = { ...menus };
    delete updatedMenus[selectedDate];

    saveMenus(updatedMenus);
  };

  // Calendar navigation.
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

    // Monday-first calendar.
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
    setSelectedDate(formatDate(today));
    setCalendarDate(
      new Date(today.getFullYear(), today.getMonth(), 1)
    );
  };

  const hasMenu = (date) =>
    Boolean(date && menus[date]?.items?.length);

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Daily Menu Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Plan, create and manage your kitchen's menu date by date.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-700"
        >
          <Plus size={18} />
          Create Menu Item
        </button>
      </div>

      {/* Success message */}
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

      {/* Overview */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
          title="Total Menu Value"
          value={`₹${totalValue.toLocaleString("en-IN")}`}
          icon={<IndianRupee size={21} />}
          color="orange"
        />
      </div>

      {/* Main calendar and menu layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_1.35fr]">
        {/* Calendar */}
        <div className="h-fit rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                Menu Calendar
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Select a date to manage its menu.
              </p>
            </div>

            <CalendarDays className="text-green-600" size={23} />
          </div>

          {/* Calendar month navigation */}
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

          {/* Weekday labels */}
          <div className="mb-2 grid grid-cols-7 text-center">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day) => (
                <div
                  key={day}
                  className="py-2 text-xs font-semibold text-gray-400"
                >
                  {day}
                </div>
              )
            )}
          </div>

          {/* Calendar dates */}
          <div className="grid grid-cols-7 gap-1.5">
            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={`empty-${index}`} />;
              }

              const isSelected = date === selectedDate;
              const isToday = date === formatDate(today);
              const hasItems = hasMenu(date);

              return (
                <button
                  key={date}
                  onClick={() => {
                    setSelectedDate(date);
                    setSavedMessage("");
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

                  {hasItems && (
                    <span
                      className={`mt-1 h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-white" : "bg-green-500"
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

          {/* Calendar legend */}
          <div className="mt-5 flex flex-wrap gap-4 border-t border-gray-100 pt-4">
            <Legend color="bg-green-600" label="Selected date" />
            <Legend color="bg-green-300" label="Today" />
            <Legend color="bg-green-500" label="Menu scheduled" />
          </div>

          {/* Selected date info */}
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
          </div>
        </div>

        {/* Selected date menu */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Menu heading */}
          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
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
                  {selectedMenu.active ? "ACTIVE" : "INACTIVE"}
                </span>
              </div>

              <p className="mt-1 text-sm text-gray-500">
                {formatDisplayDate(selectedDate)}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={toggleDayAvailability}
                className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                  selectedMenu.active
                    ? "bg-red-50 text-red-600 hover:bg-red-100"
                    : "bg-green-50 text-green-700 hover:bg-green-100"
                }`}
              >
                {selectedMenu.active ? "Deactivate" : "Activate"}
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

          {/* Food list heading */}
          <div className="flex items-center justify-between bg-gray-50 px-5 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Menu Items ({selectedItems.length})
            </p>

            {selectedItems.length > 0 && (
              <button
                onClick={deleteDailyMenu}
                className="text-xs font-semibold text-red-600 hover:text-red-700"
              >
                Delete Entire Menu
              </button>
            )}
          </div>

          {/* Menu items */}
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
                            item.type === "Veg"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {item.type}
                        </span>

                        <span
                          className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                            item.available
                              ? "bg-blue-50 text-blue-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {item.available ? "Available" : "Unavailable"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                    <p className="font-bold text-gray-900">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </p>

                    <button
                      onClick={() => openEditModal(item)}
                      title="Edit food item"
                      className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:border-green-300 hover:bg-green-50 hover:text-green-700"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() =>
                        toggleItemAvailability(item.id)
                      }
                      title="Toggle availability"
                      className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                    >
                      <Clock size={16} />
                    </button>

                    <button
                      onClick={() => deleteItem(item.id)}
                      title="Delete food item"
                      className="rounded-lg border border-gray-200 p-2 text-red-500 hover:bg-red-50"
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
                  You haven't added any food items for this date. Create
                  your own menu to get started.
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

          {/* Bottom footer */}
          <div className="flex flex-col justify-between gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {selectedItems.length} items scheduled
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Changes are saved automatically in this browser.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <IndianRupee size={16} />
              {totalValue.toLocaleString("en-IN")}
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Food Item Modal */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <form onSubmit={handleSubmit}>
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingItem ? "Edit Food Item" : "Add Food Item"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Menu for {formatDisplayDate(selectedDate)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[65vh] space-y-4 overflow-y-auto p-5">
              {/* Image */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Food Image
                </label>

                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-gray-300 p-4 hover:border-green-500">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                    {form.image ? (
                      <img
                        src={form.image}
                        alt="Food preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImagePlus
                        className="text-gray-400"
                        size={24}
                      />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      Upload food image
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      PNG, JPG or WEBP · Max 2 MB
                    </p>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Food name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Food Name *
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Paneer Butter Masala"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Category *
                </label>

                <select
                  required
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500"
                >
                  <option value="">Select category</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price and type */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Price (₹) *
                  </label>

                  <input
                    type="number"
                    min="1"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    placeholder="180"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Food Type
                  </label>

                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500"
                  >
                    <option value="Veg">Vegetarian</option>
                    <option value="Non-Veg">Non-Vegetarian</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Describe the food item..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {/* Availability */}
              <label className="flex cursor-pointer items-center justify-between rounded-xl bg-gray-50 p-4">
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Item Availability
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Allow customers to order this item.
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={form.available}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      available: e.target.checked,
                    })
                  }
                  className="h-5 w-5 accent-green-600"
                />
              </label>
            </div>

            <div className="flex justify-end gap-2 border-t border-gray-100 p-5">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                <Save size={16} />
                {editingItem ? "Update Item" : "Add to Menu"}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        {children}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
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

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2 text-xs text-gray-500">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </div>
  );
}