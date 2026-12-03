
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Utensils,
  IndianRupee,
  X,
  Filter,
  Leaf,
  Drumstick,
  Eye,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialFoodItems = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    category: "North Indian",
    price: 180,
    type: "Veg",
    status: "Available",
    description: "Paneer cooked in rich tomato and butter gravy.",
    image: "",
  },
  {
    id: 2,
    name: "Dal Tadka",
    category: "North Indian",
    price: 120,
    type: "Veg",
    status: "Available",
    description: "Yellow dal tempered with Indian spices.",
    image: "",
  },
  {
    id: 3,
    name: "Masala Dosa",
    category: "South Indian",
    price: 90,
    type: "Veg",
    status: "Available",
    description: "Crispy dosa served with potato masala.",
    image: "",
  },
  {
    id: 4,
    name: "Chicken Thali",
    category: "Non-Veg Meals",
    price: 220,
    type: "Non-Veg",
    status: "Unavailable",
    description: "Chicken curry served with rice and chapati.",
    image: "",
  },
  {
    id: 5,
    name: "Veg Thali",
    category: "Healthy Meals",
    price: 150,
    type: "Veg",
    status: "Available",
    description: "Complete vegetarian meal with rice, dal and roti.",
    image: "",
  },
];

export default function MenuItems() {
  const navigate = useNavigate();

  const [foodItems, setFoodItems] = useState(initialFoodItems);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingItem, setEditingItem] = useState(null);

  const categories = [
    "All",
    ...new Set(foodItems.map((item) => item.category)),
  ];

  const filteredItems = useMemo(() => {
    return foodItems.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [foodItems, search, categoryFilter, statusFilter]);

  const availableCount = foodItems.filter(
    (item) => item.status === "Available"
  ).length;

  const unavailableCount = foodItems.length - availableCount;

  const toggleAvailability = (id) => {
    setFoodItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Available" ? "Unavailable" : "Available",
            }
          : item
      )
    );
  };

  const deleteItem = (id) => {
    if (!window.confirm("Are you sure you want to delete this food item?")) {
      return;
    }

    setFoodItems((previous) => previous.filter((item) => item.id !== id));
  };

  const saveEdit = (e) => {
    e.preventDefault();

    setFoodItems((previous) =>
      previous.map((item) =>
        item.id === editingItem.id ? editingItem : item
      )
    );

    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Manage Food Items
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your food menu, prices and availability.
          </p>
        </div>

        <button
          onClick={() => navigate("/owner/menu/add")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          <Plus size={18} />
          Add Food Item
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Food Items"
          value={foodItems.length}
          icon={<Utensils size={22} />}
          color="blue"
        />

        <StatCard
          title="Available Items"
          value={availableCount}
          icon={<Leaf size={22} />}
          color="green"
        />

        <StatCard
          title="Unavailable Items"
          value={unavailableCount}
          icon={<Eye size={22} />}
          color="orange"
        />
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search food items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Status</option>
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>
        </div>
      </div>

      {/* Food Items Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900">All Food Items</h2>
          <p className="mt-1 text-xs text-gray-500">
            Showing {filteredItems.length} of {foodItems.length} items
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Food Item</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Food Type</th>
                <th className="px-6 py-4 font-semibold">Availability</th>
                <th className="px-6 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredItems.map((item) => (
                <tr key={item.id} className="transition hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-green-50 text-green-600">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Utensils size={20} />
                        )}
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.name}
                        </p>
                        <p className="mt-1 max-w-[220px] truncate text-xs text-gray-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {item.category}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center font-semibold text-gray-800">
                      <IndianRupee size={14} />
                      {item.price}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        item.type === "Veg"
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          item.type === "Veg" ? "bg-green-600" : "bg-red-600"
                        }`}
                      />
                      {item.type}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleAvailability(item.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.status === "Available"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.status}
                    </button>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditingItem({ ...item })}
                        title="Edit food item"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => deleteItem(item.id)}
                        title="Delete food item"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <Utensils
                      size={32}
                      className="mx-auto mb-3 text-gray-300"
                    />
                    <p className="font-medium text-gray-600">
                      No food items found
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your filters or add a new food item.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={saveEdit}
            className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Edit Food Item
              </h2>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Food Name
              </label>
              <input
                required
                value={editingItem.name}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, name: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>
              <input
                required
                value={editingItem.category}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, category: e.target.value })
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Price (₹)
              </label>
              <input
                required
                min="1"
                type="number"
                value={editingItem.price}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    price: Number(e.target.value),
                  })
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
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
          <h2 className="mt-2 text-2xl font-bold text-gray-900">{value}</h2>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>{icon}</div>
      </div>
    </div>
  );
}
