
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  X,
  Utensils,
  Image as ImageIcon,
  CheckCircle,
  Ban,
  Tags,
  Package,
  Filter,
} from "lucide-react";

const initialCategories = [
  {
    id: "CAT001",
    name: "North Indian",
    description: "Traditional North Indian meals and dishes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500",
    items: 45,
    status: "Active",
    createdAt: "12 Aug 2026",
  },
  {
    id: "CAT002",
    name: "South Indian",
    description: "Dosa, idli, vada and other South Indian dishes.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
    items: 32,
    status: "Active",
    createdAt: "15 Aug 2026",
  },
  {
    id: "CAT003",
    name: "Healthy Meals",
    description: "Nutritious and balanced everyday meals.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
    items: 28,
    status: "Active",
    createdAt: "20 Aug 2026",
  },
  {
    id: "CAT004",
    name: "Gujarati Food",
    description: "Authentic Gujarati meals and snacks.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500",
    items: 19,
    status: "Active",
    createdAt: "25 Aug 2026",
  },
  {
    id: "CAT005",
    name: "Chinese",
    description: "Chinese meals, noodles and rice dishes.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500",
    items: 24,
    status: "Inactive",
    createdAt: "01 Sep 2026",
  },
  {
    id: "CAT006",
    name: "Breakfast",
    description: "Fresh breakfast options for daily customers.",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=500",
    items: 16,
    status: "Active",
    createdAt: "05 Sep 2026",
  },
  {
    id: "CAT007",
    name: "Snacks",
    description: "Evening snacks and quick bites.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500",
    items: 21,
    status: "Active",
    createdAt: "10 Sep 2026",
  },
  {
    id: "CAT008",
    name: "Desserts",
    description: "Sweet dishes and desserts.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500",
    items: 12,
    status: "Inactive",
    createdAt: "15 Sep 2026",
  },
];

const emptyForm = {
  name: "",
  description: "",
  image: "",
  status: "Active",
};

export default function ManageCategories() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [viewCategory, setViewCategory] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const stats = {
    total: categories.length,
    active: categories.filter((item) => item.status === "Active").length,
    inactive: categories.filter((item) => item.status === "Inactive").length,
    foodItems: categories.reduce((total, item) => total + item.items, 0),
  };

  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      const matchesSearch =
        category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || category.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCategories.length / itemsPerPage)
  );

  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openAddModal = () => {
    setEditingCategory(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setForm({
      name: category.name,
      description: category.description,
      image: category.image,
      status: category.status,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
    setForm(emptyForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter a category name.");
      return;
    }

    const duplicate = categories.some(
      (item) =>
        item.name.toLowerCase() === form.name.trim().toLowerCase() &&
        item.id !== editingCategory?.id
    );

    if (duplicate) {
      alert("This category already exists.");
      return;
    }

    if (editingCategory) {
      setCategories((previous) =>
        previous.map((item) =>
          item.id === editingCategory.id
            ? { ...item, ...form, name: form.name.trim() }
            : item
        )
      );
    } else {
      const newCategory = {
        id: `CAT${String(Date.now()).slice(-5)}`,
        ...form,
        name: form.name.trim(),
        items: 0,
        createdAt: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setCategories((previous) => [newCategory, ...previous]);
      setCurrentPage(1);
    }

    closeModal();
  };

  const toggleStatus = (category) => {
    const newStatus =
      category.status === "Active" ? "Inactive" : "Active";

    setCategories((previous) =>
      previous.map((item) =>
        item.id === category.id ? { ...item, status: newStatus } : item
      )
    );
  };

  const deleteCategory = (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) return;

    setCategories((previous) =>
      previous.filter((item) => item.id !== category.id)
    );

    setViewCategory(null);
    setCurrentPage(1);
  };

  const updateForm = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Manage Food Categories
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Create, update and manage food categories across TiffinBox.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-green-800"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Tags}
          label="Total Categories"
          value={stats.total}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          icon={CheckCircle}
          label="Active Categories"
          value={stats.active}
          color="bg-green-50 text-green-700"
        />
        <StatCard
          icon={Ban}
          label="Inactive Categories"
          value={stats.inactive}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          icon={Package}
          label="Total Food Items"
          value={stats.foodItems}
          color="bg-purple-50 text-purple-600"
        />
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search category name or ID..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="min-w-36 rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Category Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-bold text-gray-900">All Categories</h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredCategories.length} categories found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Category ID</th>
                <th className="px-5 py-4">Food Items</th>
                <th className="px-5 py-4">Created Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedCategories.map((category) => (
                <tr key={category.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="h-11 w-11 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-700">
                          <Utensils size={20} />
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-gray-800">
                          {category.name}
                        </p>
                        <p className="mt-1 max-w-52 truncate text-xs text-gray-500">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {category.id}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {category.items}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {category.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        category.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {category.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <ActionButton
                        title="View category"
                        onClick={() => setViewCategory(category)}
                      >
                        <Eye size={17} />
                      </ActionButton>

                      <ActionButton
                        title="Edit category"
                        onClick={() => openEditModal(category)}
                      >
                        <Pencil size={17} />
                      </ActionButton>

                      <ActionButton
                        title={
                          category.status === "Active"
                            ? "Deactivate category"
                            : "Activate category"
                        }
                        onClick={() => toggleStatus(category)}
                      >
                        {category.status === "Active" ? (
                          <Ban size={17} />
                        ) : (
                          <CheckCircle size={17} />
                        )}
                      </ActionButton>

                      <ActionButton
                        title="Delete category"
                        danger
                        onClick={() => deleteCategory(category)}
                      >
                        <Trash2 size={17} />
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedCategories.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-14 text-center">
                    <Tags className="mx-auto mb-3 text-gray-300" size={35} />
                    <p className="font-semibold text-gray-700">
                      No categories found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filter.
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
            {filteredCategories.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}{" "}
            to{" "}
            {Math.min(currentPage * itemsPerPage, filteredCategories.length)}{" "}
            of {filteredCategories.length} categories
          </p>

          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="flex items-center px-2 text-sm text-gray-600">
              {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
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
              {editingCategory ? "Edit Category" : "Add New Category"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter the category information below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField label="Category Name *">
              <input
                required
                value={form.name}
                onChange={(e) => updateForm("name", e.target.value)}
                placeholder="e.g. North Indian"
                className="form-input"
              />
            </FormField>

            <FormField label="Description">
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  updateForm("description", e.target.value)
                }
                placeholder="Write a short category description..."
                className="form-input resize-none"
              />
            </FormField>

            <FormField label="Image URL">
              <input
                value={form.image}
                onChange={(e) => updateForm("image", e.target.value)}
                placeholder="https://example.com/category-image.jpg"
                className="form-input"
              />
            </FormField>

            {form.image && (
              <div>
                <p className="mb-2 text-xs font-medium text-gray-500">
                  Image Preview
                </p>
                <img
                  src={form.image}
                  alt="Category preview"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-28 w-28 rounded-lg border object-cover"
                />
              </div>
            )}

            <FormField label="Status">
              <select
                value={form.status}
                onChange={(e) => updateForm("status", e.target.value)}
                className="form-input"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </FormField>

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
                {editingCategory ? "Save Changes" : "Create Category"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* View Modal */}
      {viewCategory && (
        <Modal onClose={() => setViewCategory(null)}>
          <div className="mb-5 flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Category Details
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {viewCategory.id}
              </p>
            </div>
            <button
              onClick={() => setViewCategory(null)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          {viewCategory.image ? (
            <img
              src={viewCategory.image}
              alt={viewCategory.name}
              className="mb-5 h-44 w-full rounded-xl object-cover"
            />
          ) : (
            <div className="mb-5 flex h-44 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <ImageIcon size={45} />
            </div>
          )}

          <h3 className="text-lg font-bold text-gray-900">
            {viewCategory.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            {viewCategory.description || "No description provided."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <DetailBox label="Category ID" value={viewCategory.id} />
            <DetailBox
              label="Food Items"
              value={viewCategory.items}
            />
            <DetailBox
              label="Created Date"
              value={viewCategory.createdAt}
            />
            <DetailBox
              label="Status"
              value={viewCategory.status}
            />
          </div>

          <div className="mt-5 flex justify-end gap-3">
            <button
              onClick={() => {
                setViewCategory(null);
                openEditModal(viewCategory);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-800"
            >
              <Pencil size={16} />
              Edit Category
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

function ActionButton({ children, title, onClick, danger = false }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`rounded-lg p-2 transition ${
        danger
          ? "text-red-500 hover:bg-red-50"
          : "text-gray-500 hover:bg-green-50 hover:text-green-700"
      }`}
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
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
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
