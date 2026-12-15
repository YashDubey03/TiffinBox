
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  X,
  Utensils,
  Image as ImageIcon,
  CheckCircle,
  XCircle,
  Ban,
  Package,
  IndianRupee,
  Store,
  Star,
  Filter,
  Clock,
  Tags,
} from "lucide-react";

const initialFoodItems = [
  {
    id: "FOOD001",
    name: "Paneer Butter Masala",
    kitchen: "Homely Kitchen",
    kitchenId: "KIT001",
    category: "North Indian",
    price: 180,
    originalPrice: 220,
    rating: 4.8,
    orders: 245,
    status: "Active",
    approval: "Approved",
    availability: "Available",
    type: "Veg",
    description: "Creamy paneer curry prepared with fresh tomatoes and spices.",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
    createdAt: "10 Dec 2026",
  },
  {
    id: "FOOD002",
    name: "Veg Thali",
    kitchen: "Daily Dabba",
    kitchenId: "KIT003",
    category: "North Indian",
    price: 120,
    originalPrice: 150,
    rating: 4.6,
    orders: 430,
    status: "Active",
    approval: "Approved",
    availability: "Available",
    type: "Veg",
    description: "Complete Indian meal with roti, rice, dal, sabzi and salad.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
    createdAt: "09 Dec 2026",
  },
  {
    id: "FOOD003",
    name: "Chicken Biryani",
    kitchen: "Spice Junction",
    kitchenId: "KIT004",
    category: "Non-Veg",
    price: 220,
    originalPrice: 250,
    rating: 4.7,
    orders: 180,
    status: "Active",
    approval: "Approved",
    availability: "Available",
    type: "Non-Veg",
    description: "Aromatic basmati rice cooked with chicken and traditional spices.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600",
    createdAt: "08 Dec 2026",
  },
  {
    id: "FOOD004",
    name: "Masala Dosa",
    kitchen: "Healthy Tiffins",
    kitchenId: "KIT002",
    category: "South Indian",
    price: 90,
    originalPrice: 110,
    rating: 4.5,
    orders: 125,
    status: "Active",
    approval: "Pending",
    availability: "Available",
    type: "Veg",
    description: "Crispy dosa filled with spiced potato masala.",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
    createdAt: "11 Dec 2026",
  },
  {
    id: "FOOD005",
    name: "Fresh Fruit Bowl",
    kitchen: "Fresh Meal Box",
    kitchenId: "KIT005",
    category: "Healthy Meals",
    price: 100,
    originalPrice: 120,
    rating: 4.3,
    orders: 65,
    status: "Active",
    approval: "Approved",
    availability: "Unavailable",
    type: "Veg",
    description: "Seasonal fresh fruit bowl for a healthy snack.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    createdAt: "07 Dec 2026",
  },
  {
    id: "FOOD006",
    name: "Gulab Jamun",
    kitchen: "Maa Ki Rasoi",
    kitchenId: "KIT006",
    category: "Desserts",
    price: 60,
    originalPrice: 80,
    rating: 4.9,
    orders: 310,
    status: "Active",
    approval: "Approved",
    availability: "Available",
    type: "Veg",
    description: "Soft milk-solid dumplings soaked in sugar syrup.",
    image:
      "https://images.unsplash.com/photo-1666190092159-1f1e3a4a5a15?w=600",
    createdAt: "06 Dec 2026",
  },
  {
    id: "FOOD007",
    name: "Hakka Noodles",
    kitchen: "Spice Junction",
    kitchenId: "KIT004",
    category: "Chinese",
    price: 140,
    originalPrice: 160,
    rating: 4.2,
    orders: 90,
    status: "Inactive",
    approval: "Approved",
    availability: "Unavailable",
    type: "Veg",
    description: "Stir-fried noodles with vegetables and sauces.",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600",
    createdAt: "05 Dec 2026",
  },
  {
    id: "FOOD008",
    name: "Idli Sambar",
    kitchen: "Healthy Tiffins",
    kitchenId: "KIT002",
    category: "South Indian",
    price: 70,
    originalPrice: 85,
    rating: 0,
    orders: 0,
    status: "Active",
    approval: "Pending",
    availability: "Available",
    type: "Veg",
    description: "Steamed idlis served with sambar and coconut chutney.",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
    createdAt: "12 Dec 2026",
  },
];

const categories = [
  "North Indian",
  "South Indian",
  "Healthy Meals",
  "Non-Veg",
  "Desserts",
  "Chinese",
  "Breakfast",
  "Snacks",
];

const kitchens = [
  "Homely Kitchen",
  "Healthy Tiffins",
  "Daily Dabba",
  "Spice Junction",
  "Fresh Meal Box",
  "Maa Ki Rasoi",
];

const emptyForm = {
  name: "",
  kitchen: kitchens[0],
  category: categories[0],
  price: "",
  originalPrice: "",
  type: "Veg",
  description: "",
  image: "",
  status: "Active",
  approval: "Pending",
  availability: "Available",
};

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

const statusClass = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-gray-100 text-gray-600",
  Approved: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Rejected: "bg-red-100 text-red-700",
  Available: "bg-green-100 text-green-700",
  Unavailable: "bg-red-100 text-red-700",
};

export default function AdminManageFoodItems() {
  const [foodItems, setFoodItems] = useState(initialFoodItems);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [kitchenFilter, setKitchenFilter] = useState("All");
  const [approvalFilter, setApprovalFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const stats = {
    total: foodItems.length,
    active: foodItems.filter((item) => item.status === "Active").length,
    pending: foodItems.filter((item) => item.approval === "Pending").length,
    unavailable: foodItems.filter(
      (item) => item.availability === "Unavailable"
    ).length,
  };

  const filteredItems = useMemo(() => {
    return foodItems.filter((item) => {
      const term = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.kitchen.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      const matchesKitchen =
        kitchenFilter === "All" || item.kitchen === kitchenFilter;

      const matchesApproval =
        approvalFilter === "All" || item.approval === approvalFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesKitchen &&
        matchesApproval
      );
    });
  }, [
    foodItems,
    search,
    categoryFilter,
    kitchenFilter,
    approvalFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / itemsPerPage)
  );

  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openAddModal = () => {
    setEditingItem(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);

    setForm({
      name: item.name,
      kitchen: item.kitchen,
      category: item.category,
      price: String(item.price),
      originalPrice: String(item.originalPrice),
      type: item.type,
      description: item.description,
      image: item.image,
      status: item.status,
      approval: item.approval,
      availability: item.availability,
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setForm(emptyForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || Number(form.price) <= 0) {
      alert("Please enter a valid food name and price.");
      return;
    }

    if (
      form.originalPrice &&
      Number(form.originalPrice) < Number(form.price)
    ) {
      alert("Original price should not be less than selling price.");
      return;
    }

    const selectedKitchen = kitchens.indexOf(form.kitchen);
    const kitchenIds = [
      "KIT001",
      "KIT002",
      "KIT003",
      "KIT004",
      "KIT005",
      "KIT006",
    ];

    if (editingItem) {
      setFoodItems((previous) =>
        previous.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                ...form,
                name: form.name.trim(),
                price: Number(form.price),
                originalPrice: Number(form.originalPrice || form.price),
                kitchenId: kitchenIds[selectedKitchen],
              }
            : item
        )
      );
    } else {
      const newItem = {
        id: `FOOD${String(Date.now()).slice(-5)}`,
        ...form,
        name: form.name.trim(),
        price: Number(form.price),
        originalPrice: Number(form.originalPrice || form.price),
        kitchenId: kitchenIds[selectedKitchen],
        rating: 0,
        orders: 0,
        createdAt: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setFoodItems((previous) => [newItem, ...previous]);
      setCurrentPage(1);
    }

    closeModal();
  };

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const updateItem = (id, updates) => {
    setFoodItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );

    setViewItem((previous) =>
      previous?.id === id ? { ...previous, ...updates } : previous
    );
  };

  const handleDelete = (item) => {
    if (!window.confirm(`Delete "${item.name}"?`)) return;

    setFoodItems((previous) =>
      previous.filter((food) => food.id !== item.id)
    );

    setViewItem(null);
    setCurrentPage(1);
  };

  const approveItem = (item) => {
    updateItem(item.id, { approval: "Approved" });
  };

  const rejectItem = (item) => {
    if (!window.confirm(`Reject "${item.name}"?`)) return;
    updateItem(item.id, { approval: "Rejected" });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Manage All Food Items
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Monitor, review and manage food items listed by cloud kitchens.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
        >
          <Plus size={18} />
          Add Food Item
        </button>
      </div>

      {/* Stats */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Utensils}
          label="Total Food Items"
          value={stats.total}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={CheckCircle}
          label="Active Items"
          value={stats.active}
          color="bg-green-50 text-green-700"
        />
        <StatCard
          icon={Clock}
          label="Pending Approval"
          value={stats.pending}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          icon={Ban}
          label="Unavailable Items"
          value={stats.unavailable}
          color="bg-red-50 text-red-600"
        />
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
          <Filter size={17} />
          Search & Filters
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search food, kitchen or ID..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-green-600"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={kitchenFilter}
            onChange={(e) => {
              setKitchenFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Kitchens</option>
            {kitchens.map((kitchen) => (
              <option key={kitchen} value={kitchen}>
                {kitchen}
              </option>
            ))}
          </select>

          <select
            value={approvalFilter}
            onChange={(e) => {
              setApprovalFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Approval Status</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-900">All Food Items</h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredItems.length} food items found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-4">Food Item</th>
                <th className="px-5 py-4">Kitchen</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Rating</th>
                <th className="px-5 py-4">Approval</th>
                <th className="px-5 py-4">Availability</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-50 text-green-700">
                          <Utensils size={20} />
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {item.id} · {item.type}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {item.kitchen}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.kitchenId}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {item.category}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {currency(item.price)}
                    </p>
                    {item.originalPrice > item.price && (
                      <p className="text-xs text-gray-400 line-through">
                        {currency(item.originalPrice)}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                      <Star
                        size={15}
                        className="fill-amber-400 text-amber-400"
                      />
                      {item.rating || "—"}
                    </div>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.orders} orders
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge value={item.approval} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge value={item.availability} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <ActionButton
                        title="View item"
                        onClick={() => setViewItem(item)}
                      >
                        <Eye size={17} />
                      </ActionButton>

                      <ActionButton
                        title="Edit item"
                        onClick={() => openEditModal(item)}
                      >
                        <Pencil size={17} />
                      </ActionButton>

                      {item.approval === "Pending" && (
                        <>
                          <ActionButton
                            title="Approve item"
                            onClick={() => approveItem(item)}
                            success
                          >
                            <CheckCircle size={17} />
                          </ActionButton>

                          <ActionButton
                            title="Reject item"
                            onClick={() => rejectItem(item)}
                            danger
                          >
                            <XCircle size={17} />
                          </ActionButton>
                        </>
                      )}

                      <ActionButton
                        title={
                          item.status === "Active"
                            ? "Deactivate item"
                            : "Activate item"
                        }
                        onClick={() =>
                          updateItem(item.id, {
                            status:
                              item.status === "Active" ? "Inactive" : "Active",
                          })
                        }
                      >
                        {item.status === "Active" ? (
                          <Ban size={17} />
                        ) : (
                          <CheckCircle size={17} />
                        )}
                      </ActionButton>

                      <ActionButton
                        title="Delete item"
                        onClick={() => handleDelete(item)}
                        danger
                      >
                        <Trash2 size={17} />
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedItems.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-14 text-center">
                    <Package
                      size={38}
                      className="mx-auto mb-3 text-gray-300"
                    />
                    <p className="font-semibold text-gray-700">
                      No food items found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try another search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            Showing{" "}
            {filteredItems.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}{" "}
            to {Math.min(currentPage * itemsPerPage, filteredItems.length)} of{" "}
            {filteredItems.length} items
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:opacity-40"
            >
              Previous
            </button>
            <span className="px-2 text-sm text-gray-600">
              {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal onClose={closeModal}>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              {editingItem ? "Edit Food Item" : "Add New Food Item"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter the food item details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField label="Food Name *">
              <input
                required
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="e.g. Paneer Butter Masala"
                className="form-input"
              />
            </FormField>

            <FormField label="Cloud Kitchen *">
              <select
                value={form.kitchen}
                onChange={(e) => updateField("kitchen", e.target.value)}
                className="form-input"
              >
                {kitchens.map((kitchen) => (
                  <option key={kitchen} value={kitchen}>
                    {kitchen}
                  </option>
                ))}
              </select>
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Category">
                <select
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  className="form-input"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="Food Type">
                <select
                  value={form.type}
                  onChange={(e) => updateField("type", e.target.value)}
                  className="form-input"
                >
                  <option value="Veg">Vegetarian</option>
                  <option value="Non-Veg">Non-Vegetarian</option>
                </select>
              </FormField>

              <FormField label="Selling Price (₹) *">
                <input
                  required
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={(e) => updateField("price", e.target.value)}
                  placeholder="180"
                  className="form-input"
                />
              </FormField>

              <FormField label="Original Price (₹)">
                <input
                  type="number"
                  min="1"
                  value={form.originalPrice}
                  onChange={(e) =>
                    updateField("originalPrice", e.target.value)
                  }
                  placeholder="220"
                  className="form-input"
                />
              </FormField>
            </div>

            <FormField label="Description">
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  updateField("description", e.target.value)
                }
                placeholder="Describe the food item..."
                className="form-input resize-none"
              />
            </FormField>

            <FormField label="Food Image URL">
              <input
                value={form.image}
                onChange={(e) => updateField("image", e.target.value)}
                placeholder="https://example.com/food.jpg"
                className="form-input"
              />
            </FormField>

            {form.image && (
              <img
                src={form.image}
                alt="Food preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="h-28 w-28 rounded-lg border object-cover"
              />
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FormField label="Item Status">
                <select
                  value={form.status}
                  onChange={(e) => updateField("status", e.target.value)}
                  className="form-input"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </FormField>

              <FormField label="Approval">
                <select
                  value={form.approval}
                  onChange={(e) => updateField("approval", e.target.value)}
                  className="form-input"
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </FormField>

              <FormField label="Availability">
                <select
                  value={form.availability}
                  onChange={(e) =>
                    updateField("availability", e.target.value)
                  }
                  className="form-input"
                >
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
              </FormField>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
              >
                {editingItem ? "Save Changes" : "Create Food Item"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* View Food Details */}
      {viewItem && (
        <Modal onClose={() => setViewItem(null)}>
          <div className="mb-5 flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Food Item Details
              </h2>
              <p className="mt-1 text-sm text-gray-500">{viewItem.id}</p>
            </div>
            <button
              onClick={() => setViewItem(null)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          {viewItem.image ? (
            <img
              src={viewItem.image}
              alt={viewItem.name}
              className="mb-5 h-48 w-full rounded-xl object-cover"
            />
          ) : (
            <div className="mb-5 flex h-48 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <ImageIcon size={45} />
            </div>
          )}

          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                {viewItem.name}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {viewItem.kitchen}
              </p>
            </div>
            <StatusBadge value={viewItem.approval} />
          </div>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            {viewItem.description || "No description provided."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <DetailBox label="Category" value={viewItem.category} />
            <DetailBox label="Food Type" value={viewItem.type} />
            <DetailBox label="Selling Price" value={currency(viewItem.price)} />
            <DetailBox label="Original Price" value={currency(viewItem.originalPrice)} />
            <DetailBox label="Total Orders" value={viewItem.orders} />
            <DetailBox label="Rating" value={viewItem.rating || "No ratings"} />
            <DetailBox label="Item Status" value={viewItem.status} />
            <DetailBox label="Availability" value={viewItem.availability} />
          </div>

          <div className="mt-5 flex flex-wrap justify-end gap-2">
            {viewItem.approval === "Pending" && (
              <>
                <button
                  onClick={() => approveItem(viewItem)}
                  className="rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-800"
                >
                  Approve
                </button>
                <button
                  onClick={() => rejectItem(viewItem)}
                  className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Reject
                </button>
              </>
            )}

            <button
              onClick={() => {
                setViewItem(null);
                openEditModal(viewItem);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Pencil size={16} />
              Edit Item
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className={`mb-3 inline-flex rounded-lg p-3 ${color}`}>
        <Icon size={21} />
      </div>
      <p className="text-sm text-gray-500">{label}</p>
      <h3 className="mt-1 text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  );
}

function StatusBadge({ value }) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
        statusClass[value] || "bg-gray-100 text-gray-600"
      }`}
    >
      {value}
    </span>
  );
}

function ActionButton({
  children,
  title,
  onClick,
  danger = false,
  success = false,
}) {
  const style = danger
    ? "text-red-500 hover:bg-red-50"
    : success
      ? "text-green-600 hover:bg-green-50"
      : "text-gray-500 hover:bg-gray-100";

  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`rounded-lg p-2 transition ${style}`}
    >
      {children}
    </button>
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
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        {children}
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </span>
      {children}
    </label>
  );
}

function DetailBox({ label, value }) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value}
      </p>
    </div>
  );
}
