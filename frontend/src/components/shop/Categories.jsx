
import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../../api/axiosInstance";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  X,
  FolderOpen,
  CheckCircle2,
  XCircle,
  Utensils,
  RefreshCw,
} from "lucide-react";

// ==========================================
// INITIAL FORM
// ==========================================

const emptyCategory = {
  name: "",
  description: "",
  status: "Active",
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");

  // LOADING STATES
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  // MODAL STATES
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditOptions, setShowEditOptions] = useState(false);
  const [showDeleteOptions, setShowDeleteOptions] = useState(false);

  // SELECTED DATA
  const [selectedCategory, setSelectedCategory] = useState(null);

  // FORM STATES
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);

// ==========================================
// GET SHOP ID
// FETCH FROM BACKEND IF NOT IN LOCAL STORAGE
// ==========================================

const getShopId = async () => {
  // First check localStorage
  let shopId = localStorage.getItem("shopId");

  if (shopId) {
    return shopId;
  }

  // If missing, fetch from backend
  try {
    const response = await axiosInstance.get("/shop/my-shops");

    const data = response.data;

    const shops =
      data?.shops ??
      data?.myShops ??
      data?.data?.shops ??
      data?.data ??
      [];

    let shop = null;

    if (Array.isArray(shops)) {
      shop = shops[0] || null;
    } else if (shops && typeof shops === "object") {
      shop = shops;
    }

    shop =
      shop ||
      data?.shop ||
      data?.data?.shop ||
      null;

    shopId =
      shop?._id ||
      shop?.id ||
      data?.shopId ||
      data?.data?.shopId ||
      "";

    if (!shopId) {
      throw new Error(
        "No shop found for this account. Please check your shop registration."
      );
    }

    // Save for future requests
    localStorage.setItem("shopId", String(shopId));

    console.log("Shop ID fetched successfully:", shopId);

    return String(shopId);
  } catch (error) {
    console.error(
      "GET SHOP ID ERROR:",
      error.response?.data || error
    );

    throw error;
  }
};

  // ==========================================
  // FORMAT CATEGORY DATA
  // ==========================================

  const formatCategory = (category) => ({
    ...category,

    id: category._id,

    status: category.isActive ? "Active" : "Inactive",

    foodItemCount:
      category.foodItemCount ??
      category.foodItems?.length ??
      0,
  });

  // ==========================================
  // FETCH ALL CATEGORIES
  // ==========================================

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

const shopId = await getShopId();

      const response = await axiosInstance.get(
        `/shop/${shopId}/categories`
      );

      const categoryData = response.data.categories;

      if (!Array.isArray(categoryData)) {
        throw new Error("Invalid categories response from server.");
      }

      const formattedCategories = categoryData.map(formatCategory);

      setCategories(formattedCategories);

      // Refresh selected category if modal is open
      setSelectedCategory((previous) => {
        if (!previous) return previous;

        return (
          formattedCategories.find(
            (category) => category.id === previous.id
          ) || null
        );
      });

    } catch (err) {
      console.error("Fetch Categories:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch categories."
      );

    } finally {
      setLoading(false);
    }
  }, []);

  // FETCH WHEN COMPONENT LOADS
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // ==========================================
  // SEARCH
  // ==========================================

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  // ==========================================
  // STATISTICS
  // ==========================================

  const activeCount = categories.filter(
    (category) => category.isActive
  ).length;

  const inactiveCount = categories.length - activeCount;

  const totalFoodItems = categories.reduce(
    (total, category) => total + category.foodItemCount,
    0
  );

  // ==========================================
  // ADD CATEGORY MODAL
  // ==========================================

  const openAddModal = () => {
    setEditingCategoryId(null);
    setCategoryForm(emptyCategory);
    setShowCategoryModal(true);
  };

  // ==========================================
  // EDIT CATEGORY
  // ==========================================

  const openEditOptionsModal = (category) => {
    setSelectedCategory(category);
    setShowEditOptions(true);
  };

  const openCategoryEdit = () => {
    if (!selectedCategory) return;

    setEditingCategoryId(selectedCategory.id);

    setCategoryForm({
      name: selectedCategory.name,
      description: selectedCategory.description || "",
      status: selectedCategory.isActive ? "Active" : "Inactive",
    });

    setShowEditOptions(false);
    setShowCategoryModal(true);
  };

  // ==========================================
  // CREATE / UPDATE CATEGORY
  // ==========================================

  const handleCategorySubmit = async (e) => {
    e.preventDefault();

    const trimmedName = categoryForm.name.trim();

    if (!trimmedName) {
      alert("Category name is required.");
      return;
    }

    // FRONTEND DUPLICATE CHECK
    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === trimmedName.toLowerCase() &&
        category.id !== editingCategoryId
    );

    if (duplicate) {
      alert("This category already exists.");
      return;
    }

    try {
      setSubmitting(true);
const shopId = await getShopId();

      const categoryData = {
        name: trimmedName,
        description: categoryForm.description.trim(),
        isActive: categoryForm.status === "Active",
      };

      let response;

      if (editingCategoryId) {
        // UPDATE CATEGORY
        response = await axiosInstance.put(
          `/shop/${shopId}/categories/${editingCategoryId}`,
          categoryData
        );

        console.log(
          "CATEGORY UPDATED:",
          response.data
        );

      } else {
        // CREATE CATEGORY
        response = await axiosInstance.post(
          `/shop/${shopId}/categories`,
          categoryData
        );

        console.log(
          "CATEGORY CREATED:",
          response.data
        );
      }

      await fetchCategories();

      setShowCategoryModal(false);
      setCategoryForm(emptyCategory);
      setEditingCategoryId(null);

    } catch (err) {
      console.error("Category Submit:", err);

      alert(
        err.response?.data?.message ||
        err.message ||
        "Failed to save category."
      );

    } finally {
      setSubmitting(false);
    }
  };

  // ==========================================
  // VIEW CATEGORY
  // ==========================================

  const openViewModal = (category) => {
    setSelectedCategory(category);
    setShowViewModal(true);
  };

  // ==========================================
  // DELETE OPTIONS
  // ==========================================

  const openDeleteOptionsModal = (category) => {
    setSelectedCategory(category);
    setShowDeleteOptions(true);
  };

  // ==========================================
  // DELETE ENTIRE CATEGORY
  // ==========================================

  // const deleteEntireCategory = async () => {
  //   if (!selectedCategory) return;

  //   const confirmed = window.confirm(
  //     `Delete entire "${selectedCategory.name}" category?`
  //   );

  //   if (!confirmed) return;

  //   try {
  //     setActionLoading(true);

  //   const shopId = await getShopId();

  //     const response = await axiosInstance.delete(
  //       `/shop/${shopId}/categories/${selectedCategory.id}`
  //     );

  //     console.log("CATEGORY DELETED:", response.data);

  //     setCategories((previous) =>
  //       previous.filter(
  //         (category) => category.id !== selectedCategory.id
  //       )
  //     );

  //     setShowDeleteOptions(false);
  //     setShowViewModal(false);
  //     setSelectedCategory(null);

  //   } catch (err) {
  //     console.error("Delete Category:", err);

  //     alert(
  //       err.response?.data?.message ||
  //       err.message ||
  //       "Failed to delete category."
  //     );

  //   } finally {
  //     setActionLoading(false);
  //   }
  // }

  const deleteEntireCategory = async () => {
  if (!selectedCategory) return;

  const confirmed = window.confirm(
    `Are you sure you want to delete "${selectedCategory.name}"?`
  );

  if (!confirmed) return;

  try {
    setActionLoading(true);

    const shopId = await getShopId();

    console.log("DELETE CATEGORY DETAILS:", {
      shopId,
      categoryId: selectedCategory.id,
      categoryName: selectedCategory.name,
    });

    const response = await axiosInstance.delete(
      `/shop/${shopId}/categories/${selectedCategory.id}`
    );

    console.log("DELETE API RESPONSE:", response.data);

    // Remove deleted category from frontend
    setCategories((previous) =>
      previous.filter(
        (category) => category.id !== selectedCategory.id
      )
    );

    setShowDeleteOptions(false);
    setShowViewModal(false);
    setSelectedCategory(null);

    alert("Category deleted successfully.");

  } catch (err) {
    console.error("DELETE CATEGORY ERROR:", err);
    console.error("ERROR RESPONSE:", err.response?.data);
    console.error("STATUS CODE:", err.response?.status);

    alert(
      err.response?.data?.message ||
      err.message ||
      "Failed to delete category."
    );

  } finally {
    setActionLoading(false);
  }
};

  // ==========================================
  // ACTIVATE / DEACTIVATE CATEGORY
  // ==========================================

  const toggleStatus = async (category) => {
    try {
      setActionLoading(true);

      const shopId = await getShopId();

      const newStatus = !category.isActive;

      const response = await axiosInstance.put(
        `/shop/${shopId}/categories/${category.id}`,
        {
          isActive: newStatus,
        }
      );

      console.log("CATEGORY STATUS UPDATED:", response.data);

      // Update local state
      setCategories((previous) =>
        previous.map((item) =>
          item.id === category.id
            ? {
                ...item,
                isActive: newStatus,
                status: newStatus ? "Active" : "Inactive",
              }
            : item
        )
      );

      setSelectedCategory((previous) =>
        previous?.id === category.id
          ? {
              ...previous,
              isActive: newStatus,
              status: newStatus ? "Active" : "Inactive",
            }
          : previous
      );

    } catch (err) {
      console.error("Toggle Category Status:", err);

      alert(
        err.response?.data?.message ||
        err.message ||
        "Failed to update category status."
      );

    } finally {
      setActionLoading(false);
    }
  };

  // ==========================================
  // CLOSE MODALS
  // ==========================================

  const closeCategoryModal = () => {
    setShowCategoryModal(false);
    setCategoryForm(emptyCategory);
    setEditingCategoryId(null);
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Food Categories
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage categories and their food items.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
        >
          <Plus size={18} />
          Add Category
        </button>

      </div>

      {/* STATISTICS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">

        <StatCard
          title="Total Categories"
          value={categories.length}
          icon={<FolderOpen size={22} />}
          color="blue"
        />

        <StatCard
          title="Active Categories"
          value={activeCount}
          icon={<CheckCircle2 size={22} />}
          color="green"
        />

        <StatCard
          title="Inactive Categories"
          value={inactiveCount}
          icon={<XCircle size={22} />}
          color="orange"
        />

        <StatCard
          title="Total Food Items"
          value={totalFoodItems}
          icon={<Utensils size={22} />}
          color="purple"
        />

      </div>

      {/* CATEGORY TABLE */}

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-semibold text-gray-900">
              All Categories
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Manage categories and their associated food items.
            </p>
          </div>

          <div className="flex items-center gap-2">

            <div className="relative w-full sm:max-w-xs">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-500"
              />

            </div>

            <button
              type="button"
              onClick={fetchCategories}
              disabled={loading}
              title="Refresh categories"
              className="rounded-xl border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />
            </button>

          </div>

        </div>

        {/* ERROR MESSAGE */}

        {error && (
          <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <p>{error}</p>

            <button
              onClick={fetchCategories}
              className="mt-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px] text-left">

            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Food Items</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (

                <tr>
                  <td colSpan="5" className="py-12 text-center text-gray-500">
                    Loading categories...
                  </td>
                </tr>

              ) : filteredCategories.map((category) => (

                <tr key={category.id} className="hover:bg-gray-50">

                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
                        <Utensils size={18} />
                      </div>

                      <span className="font-medium text-gray-800">
                        {category.name}
                      </span>

                    </div>

                  </td>

                  <td className="px-6 py-4 text-sm text-gray-500">
                    {category.description || "—"}
                  </td>

                  <td className="px-6 py-4">

                    <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                      {category.foodItemCount} Items
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <button
                      onClick={() => toggleStatus(category)}
                      disabled={actionLoading}
                      className={`rounded-full px-3 py-1 text-xs font-semibold disabled:opacity-50 ${
                        category.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {category.status}
                    </button>

                  </td>

                  <td className="px-6 py-4">

                    <div className="flex justify-end gap-2">

                      <button
                        onClick={() => openViewModal(category)}
                        title="View category"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => openEditOptionsModal(category)}
                        title="Edit category"
                        className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => openDeleteOptionsModal(category)}
                        title="Delete category"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

              {!loading && filteredCategories.length === 0 && (

                <tr>
                  <td colSpan="5" className="py-12 text-center text-gray-500">
                    {search
                      ? "No categories found."
                      : "No categories created yet."}
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ======================================
          ADD / EDIT CATEGORY MODAL
      ====================================== */}

      {showCategoryModal && (

        <Modal
          title={
            editingCategoryId
              ? "Edit Category"
              : "Add New Category"
          }
          onClose={closeCategoryModal}
          size="max-w-2xl"
        >

          <form onSubmit={handleCategorySubmit} className="space-y-5">

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category Name *
              </label>

              <input
                required
                maxLength={50}
                value={categoryForm.name}
                onChange={(e) =>
                  setCategoryForm({
                    ...categoryForm,
                    name: e.target.value,
                  })
                }
                placeholder="e.g. North Indian"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                rows="3"
                maxLength={200}
                value={categoryForm.description}
                onChange={(e) =>
                  setCategoryForm({
                    ...categoryForm,
                    description: e.target.value,
                  })
                }
                placeholder="Describe the category..."
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category Status
              </label>

              <select
                value={categoryForm.status}
                onChange={(e) =>
                  setCategoryForm({
                    ...categoryForm,
                    status: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

            <div className="flex justify-end gap-3 pt-2">

              <button
                type="button"
                onClick={closeCategoryModal}
                disabled={submitting}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-60"
              >
                {submitting
                  ? "Saving..."
                  : editingCategoryId
                    ? "Save Changes"
                    : "Create Category"}
              </button>

            </div>

          </form>

        </Modal>

      )}

      {/* ======================================
          VIEW CATEGORY MODAL
      ====================================== */}

      {showViewModal && selectedCategory && (

        <Modal
          title="Category Details"
          onClose={() => setShowViewModal(false)}
          size="max-w-2xl"
        >

          <div className="space-y-5">

            <div className="flex flex-wrap items-start justify-between gap-3">

              <div>

                <h3 className="text-xl font-bold text-gray-900">
                  {selectedCategory.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {selectedCategory.description || "No description"}
                </p>

              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  selectedCategory.isActive
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {selectedCategory.status}
              </span>

            </div>

            <div className="flex items-center justify-between rounded-xl bg-green-50 p-4">

              <div>

                <p className="text-sm font-medium text-green-800">
                  Total Food Items
                </p>

                <p className="text-2xl font-bold text-green-700">
                  {selectedCategory.foodItemCount}
                </p>

              </div>

              <Utensils size={28} className="text-green-600" />

            </div>

            <div className="flex justify-end border-t pt-4">

              <button
                onClick={() => setShowViewModal(false)}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
              >
                Close
              </button>

            </div>

          </div>

        </Modal>

      )}

      {/* ======================================
          EDIT OPTIONS MODAL
      ====================================== */}

      {showEditOptions && selectedCategory && (

        <Modal
          title="What do you want to edit?"
          onClose={() => setShowEditOptions(false)}
        >

          <div className="space-y-3">

            <button
              onClick={openCategoryEdit}
              className="flex w-full items-center gap-4 rounded-xl border border-gray-200 p-4 text-left hover:border-green-500 hover:bg-green-50"
            >

              <div className="rounded-lg bg-green-100 p-3 text-green-700">
                <FolderOpen size={22} />
              </div>

              <div>

                <p className="font-semibold text-gray-800">
                  Edit Entire Category
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Change category name, description and status.
                </p>

              </div>

            </button>

          </div>

        </Modal>

      )}

      {/* ======================================
          DELETE OPTIONS MODAL
      ====================================== */}

      {showDeleteOptions && selectedCategory && (

        <Modal
          title="What do you want to delete?"
          onClose={() => setShowDeleteOptions(false)}
        >

          <div className="space-y-3">

            <button
              onClick={deleteEntireCategory}
              disabled={actionLoading}
              className="flex w-full items-center gap-4 rounded-xl border border-red-100 p-4 text-left hover:bg-red-50 disabled:opacity-50"
            >

              <div className="rounded-lg bg-red-100 p-3 text-red-600">
                <FolderOpen size={22} />
              </div>

              <div>

                <p className="font-semibold text-red-700">
                  Delete Entire Category
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Delete "{selectedCategory.name}".
                  Food item handling depends on your backend delete controller.
                </p>

              </div>

            </button>

          </div>

        </Modal>

      )}

    </div>
  );
}

// ==========================================
// REUSABLE MODAL
// ==========================================

function Modal({
  title,
  onClose,
  children,
  size = "max-w-md",
}) {
  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div
        className={`w-full ${size} max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl`}
      >

        <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white p-5">

          <h2 className="text-lg font-bold text-gray-900">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>

        </div>

        <div className="p-5">
          {children}
        </div>

      </div>

    </div>

  );
}

// ==========================================
// REUSABLE STATISTICS CARD
// ==========================================

function StatCard({
  title,
  value,
  icon,
  color,
}) {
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
