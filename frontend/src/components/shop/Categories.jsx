
import { useState } from "react";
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
} from "lucide-react";

// INITIAL CATEGORY DATA
const initialCategories = [
  {
    id: 1,
    name: "North Indian",
    description: "Traditional North Indian meals and dishes",
    status: "Active",
    foodItems: [
      {
        id: 101,
        name: "Paneer Thali",
        description: "Paneer, roti, rice and dal",
        price: 150,
      },
      {
        id: 102,
        name: "Dal Makhani",
        description: "Creamy traditional dal",
        price: 120,
      },
      {
        id: 103,
        name: "Shahi Paneer",
        description: "Paneer in rich creamy gravy",
        price: 180,
      },
    ],
  },
  {
    id: 2,
    name: "South Indian",
    description: "Dosa, idli, uttapam and more",
    status: "Active",
    foodItems: [
      {
        id: 201,
        name: "Masala Dosa",
        description: "Crispy dosa with potato filling",
        price: 90,
      },
      {
        id: 202,
        name: "Idli Sambhar",
        description: "Soft idli with sambhar",
        price: 60,
      },
    ],
  },
  {
    id: 3,
    name: "Healthy Meals",
    description: "Healthy and nutritious food options",
    status: "Active",
    foodItems: [],
  },
  {
    id: 4,
    name: "Snacks",
    description: "Evening snacks and light food",
    status: "Inactive",
    foodItems: [],
  },
];

const emptyFood = {
  name: "",
  description: "",
  price: "",
};

const emptyCategory = {
  name: "",
  description: "",
  status: "Active",
  foodItems: [],
};

export default function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");

  // MODAL STATES
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditOptions, setShowEditOptions] = useState(false);
  const [showDeleteOptions, setShowDeleteOptions] = useState(false);
  const [showFoodModal, setShowFoodModal] = useState(false);

  // SELECTED DATA
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedFood, setSelectedFood] = useState(null);

  // FORM STATES
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [foodForm, setFoodForm] = useState(emptyFood);
  const [newFood, setNewFood] = useState(emptyFood);
  const [foodEditMode, setFoodEditMode] = useState(false);

  // SEARCH
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  // STATISTICS
  const activeCount = categories.filter(
    (category) => category.status === "Active"
  ).length;

  const inactiveCount = categories.length - activeCount;

  const totalFoodItems = categories.reduce(
    (total, category) => total + category.foodItems.length,
    0
  );

  // FIND CATEGORY
  const getCategory = (id) =>
    categories.find((category) => category.id === id);

  // VALIDATE FOOD
  const validateFood = (food) => {
    if (!food.name.trim()) {
      alert("Please enter food name.");
      return false;
    }

    if (food.price === "" || !Number.isFinite(Number(food.price))) {
      alert("Please enter a valid food price.");
      return false;
    }

    if (Number(food.price) < 0) {
      alert("Price cannot be negative.");
      return false;
    }

    return true;
  };

  // ADD CATEGORY
  const openAddModal = () => {
    setEditingCategoryId(null);
    setCategoryForm({
      ...emptyCategory,
      foodItems: [],
    });
    setNewFood(emptyFood);
    setShowCategoryModal(true);
  };

  // EDIT CATEGORY
  const openCategoryEdit = () => {
    if (!selectedCategory) return;

    const category = getCategory(selectedCategory.id);

    if (!category) return;

    setEditingCategoryId(category.id);

    setCategoryForm({
      name: category.name,
      description: category.description,
      status: category.status,
      foodItems: [...category.foodItems],
    });

    setNewFood(emptyFood);
    setShowEditOptions(false);
    setShowCategoryModal(true);
  };

  // ADD FOOD INSIDE CATEGORY FORM
  const addFoodToCategory = () => {
    if (!validateFood(newFood)) return;

    const food = {
      id: Date.now() + Math.random(),
      name: newFood.name.trim(),
      description: newFood.description.trim(),
      price: Number(newFood.price),
    };

    setCategoryForm((previous) => ({
      ...previous,
      foodItems: [...previous.foodItems, food],
    }));

    setNewFood(emptyFood);
  };

  // REMOVE FOOD FROM CATEGORY FORM
  const removeFoodFromForm = (foodId) => {
    setCategoryForm((previous) => ({
      ...previous,
      foodItems: previous.foodItems.filter(
        (food) => food.id !== foodId
      ),
    }));
  };

  // SAVE CATEGORY
  const handleCategorySubmit = (e) => {
    e.preventDefault();

    const trimmedName = categoryForm.name.trim();

    if (!trimmedName) {
      alert("Category name is required.");
      return;
    }

    // CHECK DUPLICATE CATEGORY
    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === trimmedName.toLowerCase() &&
        category.id !== editingCategoryId
    );

    if (duplicate) {
      alert("This category already exists.");
      return;
    }

    const categoryData = {
      name: trimmedName,
      description: categoryForm.description.trim(),
      status: categoryForm.status,
      foodItems: [...categoryForm.foodItems],
    };

    if (editingCategoryId !== null) {
      // UPDATE EXISTING CATEGORY
      const updatedCategory = {
        id: editingCategoryId,
        ...categoryData,
      };

      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingCategoryId
            ? updatedCategory
            : category
        )
      );

      setSelectedCategory((previous) =>
        previous?.id === editingCategoryId
          ? updatedCategory
          : previous
      );

      console.log("CATEGORY UPDATED:", updatedCategory);
    } else {
      // CREATE NEW CATEGORY
      const newCategory = {
        id: Date.now(),
        ...categoryData,
      };

      setCategories((previous) => [
        ...previous,
        newCategory,
      ]);

      console.log("NEW CATEGORY CREATED:", newCategory);
    }

    setShowCategoryModal(false);
    setCategoryForm(emptyCategory);
    setNewFood(emptyFood);
    setEditingCategoryId(null);
  };

  // VIEW CATEGORY
  const openViewModal = (category) => {
    setSelectedCategory(category);
    setShowViewModal(true);
  };

  // REFRESH SELECTED CATEGORY
  const refreshSelectedCategory = (categoryId, updatedData) => {
    let updatedCategory;

    setCategories((previous) =>
      previous.map((category) => {
        if (category.id === categoryId) {
          updatedCategory = {
            ...category,
            ...updatedData,
          };

          return updatedCategory;
        }

        return category;
      })
    );

    setSelectedCategory((previous) =>
      previous?.id === categoryId
        ? {
            ...previous,
            ...updatedData,
          }
        : previous
    );
  };

  // OPEN ADD FOOD MODAL
  const openAddFoodModal = () => {
    setSelectedFood(null);
    setFoodForm(emptyFood);
    setFoodEditMode(false);
    setShowFoodModal(true);
  };

  // ADD / UPDATE FOOD
  const handleFoodSubmit = (e) => {
    e.preventDefault();

    if (!validateFood(foodForm)) return;
    if (!selectedCategory) return;

    const category = getCategory(selectedCategory.id);

    if (!category) return;

    let updatedFoods;

    if (foodEditMode && selectedFood) {
      updatedFoods = category.foodItems.map((food) =>
        food.id === selectedFood.id
          ? {
              ...food,
              name: foodForm.name.trim(),
              description: foodForm.description.trim(),
              price: Number(foodForm.price),
            }
          : food
      );
    } else {
      updatedFoods = [
        ...category.foodItems,
        {
          id: Date.now(),
          name: foodForm.name.trim(),
          description: foodForm.description.trim(),
          price: Number(foodForm.price),
        },
      ];
    }

    refreshSelectedCategory(category.id, {
      foodItems: updatedFoods,
    });

    console.log(
      foodEditMode ? "FOOD ITEM UPDATED:" : "NEW FOOD ITEM ADDED:",
      updatedFoods
    );

    setShowFoodModal(false);
    setFoodForm(emptyFood);
    setSelectedFood(null);
    setFoodEditMode(false);
  };

  // EDIT OPTIONS
  const openEditOptionsModal = (category) => {
    setSelectedCategory(category);
    setShowEditOptions(true);
  };

  // EDIT SPECIFIC FOOD
  const editSpecificFood = (food) => {
    setSelectedFood(food);

    setFoodForm({
      name: food.name,
      description: food.description || "",
      price: String(food.price),
    });

    setFoodEditMode(true);
    setShowEditOptions(false);
    setShowFoodModal(true);
  };

  // DELETE OPTIONS
  const openDeleteOptionsModal = (category) => {
    setSelectedCategory(category);
    setShowDeleteOptions(true);
  };

  // DELETE ENTIRE CATEGORY
  const deleteEntireCategory = () => {
    if (!selectedCategory) return;

    const confirmed = window.confirm(
      `Delete entire "${selectedCategory.name}" category and all its food items?`
    );

    if (!confirmed) return;

    setCategories((previous) =>
      previous.filter(
        (category) => category.id !== selectedCategory.id
      )
    );

    console.log("CATEGORY DELETED:", selectedCategory);

    setShowDeleteOptions(false);
    setShowViewModal(false);
    setSelectedCategory(null);
  };

  // DELETE SPECIFIC FOOD
  const deleteSpecificFood = (food) => {
    if (!selectedCategory) return;

    const confirmed = window.confirm(
      `Delete "${food.name}" from this category?`
    );

    if (!confirmed) return;

    const category = getCategory(selectedCategory.id);

    if (!category) return;

    const updatedFoods = category.foodItems.filter(
      (item) => item.id !== food.id
    );

    refreshSelectedCategory(category.id, {
      foodItems: updatedFoods,
    });

    console.log("FOOD ITEM DELETED:", food);

    setShowDeleteOptions(false);
  };

  // TOGGLE STATUS
  const toggleStatus = (id) => {
    setCategories((previous) =>
      previous.map((category) => {
        if (category.id !== id) return category;

        const updatedCategory = {
          ...category,
          status:
            category.status === "Active" ? "Inactive" : "Active",
        };

        setSelectedCategory((selected) =>
          selected?.id === id ? updatedCategory : selected
        );

        console.log("CATEGORY STATUS UPDATED:", updatedCategory);

        return updatedCategory;
      })
    );
  };

  // CLOSE CATEGORY MODAL
  const closeCategoryModal = () => {
    setShowCategoryModal(false);
    setCategoryForm(emptyCategory);
    setNewFood(emptyFood);
    setEditingCategoryId(null);
  };

  // CLOSE FOOD MODAL
  const closeFoodModal = () => {
    setShowFoodModal(false);
    setFoodForm(emptyFood);
    setSelectedFood(null);
    setFoodEditMode(false);
  };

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
        </div>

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
              {filteredCategories.map((category) => (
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
                      {category.foodItems.length} Items
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleStatus(category.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        category.status === "Active"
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
                        title="Edit category or food"
                        className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => openDeleteOptionsModal(category)}
                        title="Delete category or food"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCategories.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-gray-500">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT CATEGORY MODAL */}
      {showCategoryModal && (
        <Modal
          title={editingCategoryId !== null ? "Edit Category" : "Add New Category"}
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

            {/* FOOD ITEMS INSIDE CATEGORY */}
            <div className="space-y-4 rounded-xl border border-gray-200 p-4">

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Food Items
                  </h3>
                  <p className="text-xs text-gray-500">
                    Add food items under this category.
                  </p>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  {categoryForm.foodItems.length} Items
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  placeholder="Food name"
                  value={newFood.name}
                  onChange={(e) =>
                    setNewFood({
                      ...newFood,
                      name: e.target.value,
                    })
                  }
                  className="rounded-xl border border-gray-200 px-4 py-3 text-sm"
                />

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Price (₹)"
                  value={newFood.price}
                  onChange={(e) =>
                    setNewFood({
                      ...newFood,
                      price: e.target.value,
                    })
                  }
                  className="rounded-xl border border-gray-200 px-4 py-3 text-sm"
                />
              </div>

              <textarea
                rows="2"
                placeholder="Food description"
                value={newFood.description}
                onChange={(e) =>
                  setNewFood({
                    ...newFood,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm"
              />

              <button
                type="button"
                onClick={addFoodToCategory}
                className="inline-flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-100"
              >
                <Plus size={16} />
                Add Food Item
              </button>

              {categoryForm.foodItems.length > 0 && (
                <div className="space-y-2">
                  {categoryForm.foodItems.map((food) => (
                    <div
                      key={food.id}
                      className="flex items-center justify-between gap-3 rounded-lg bg-gray-50 p-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {food.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {food.description || "No description"}
                        </p>
                        <p className="text-xs font-semibold text-green-700">
                          ₹{food.price}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFoodFromForm(food.id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeCategoryModal}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                {editingCategoryId !== null ? "Save Changes" : "Create Category"}
              </button>
            </div>

          </form>
        </Modal>
      )}

      {/* VIEW CATEGORY MODAL */}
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
                  selectedCategory.status === "Active"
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
                  {selectedCategory.foodItems.length}
                </p>
              </div>

              <Utensils size={28} className="text-green-600" />
            </div>

            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">
                Food Items in this Category
              </h3>

              <button
                onClick={openAddFoodModal}
                className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white"
              >
                <Plus size={15} />
                Add Food
              </button>
            </div>

            {selectedCategory.foodItems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-300 py-10 text-center">
                <Utensils size={30} className="mx-auto text-gray-300" />

                <p className="mt-3 font-medium text-gray-600">
                  No food items available
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  Add your first food item to this category.
                </p>
              </div>
            ) : (
              <div className="max-h-80 space-y-3 overflow-y-auto">
                {selectedCategory.foodItems.map((food, index) => (
                  <div
                    key={food.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                        <Utensils size={18} />
                      </div>

                      <div>
                        <p className="font-semibold text-gray-800">
                          {index + 1}. {food.name}
                        </p>

                        <p className="text-xs text-gray-500">
                          {food.description || "No description"}
                        </p>

                        <p className="mt-1 text-sm font-semibold text-green-700">
                          ₹{food.price}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 gap-1">
                      <button
                        onClick={() => editSpecificFood(food)}
                        title="Edit food"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => deleteSpecificFood(food)}
                        title="Delete food"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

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

      {/* EDIT OPTIONS MODAL */}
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
                  Change category name, description, status and food items.
                </p>
              </div>
            </button>

            <div className="rounded-xl border border-gray-200 p-4">
              <p className="mb-3 font-semibold text-gray-800">
                Edit Specific Food Item
              </p>

              {selectedCategory.foodItems.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No food items available.
                </p>
              ) : (
                <div className="max-h-60 space-y-2 overflow-y-auto">
                  {selectedCategory.foodItems.map((food) => (
                    <button
                      key={food.id}
                      onClick={() => editSpecificFood(food)}
                      className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-left hover:bg-green-50"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {food.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          ₹{food.price}
                        </p>
                      </div>

                      <Pencil size={16} className="text-green-600" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* DELETE OPTIONS MODAL */}
      {showDeleteOptions && selectedCategory && (
        <Modal
          title="What do you want to delete?"
          onClose={() => setShowDeleteOptions(false)}
        >
          <div className="space-y-3">

            <button
              onClick={deleteEntireCategory}
              className="flex w-full items-center gap-4 rounded-xl border border-red-100 p-4 text-left hover:bg-red-50"
            >
              <div className="rounded-lg bg-red-100 p-3 text-red-600">
                <FolderOpen size={22} />
              </div>

              <div>
                <p className="font-semibold text-red-700">
                  Delete Entire Category
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Delete "{selectedCategory.name}" and all{" "}
                  {selectedCategory.foodItems.length} food items inside it.
                </p>
              </div>
            </button>

            <div className="rounded-xl border border-gray-200 p-4">
              <p className="mb-3 font-semibold text-gray-800">
                Delete Specific Food Item
              </p>

              {selectedCategory.foodItems.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No food items available.
                </p>
              ) : (
                <div className="max-h-60 space-y-2 overflow-y-auto">
                  {selectedCategory.foodItems.map((food) => (
                    <button
                      key={food.id}
                      onClick={() => deleteSpecificFood(food)}
                      className="flex w-full items-center justify-between rounded-lg bg-gray-50 p-3 text-left hover:bg-red-50"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {food.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          ₹{food.price}
                        </p>
                      </div>

                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* ADD / EDIT INDIVIDUAL FOOD MODAL */}
      {showFoodModal && (
        <Modal
          title={foodEditMode ? "Edit Food Item" : "Add Food Item"}
          onClose={closeFoodModal}
        >
          <form onSubmit={handleFoodSubmit} className="space-y-4">

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Food Name *
              </label>

              <input
                required
                maxLength={80}
                value={foodForm.name}
                onChange={(e) =>
                  setFoodForm({
                    ...foodForm,
                    name: e.target.value,
                  })
                }
                placeholder="e.g. Paneer Thali"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Food Description
              </label>

              <textarea
                rows="3"
                value={foodForm.description}
                onChange={(e) =>
                  setFoodForm({
                    ...foodForm,
                    description: e.target.value,
                  })
                }
                placeholder="Describe the food item..."
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Price (₹) *
              </label>

              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={foodForm.price}
                onChange={(e) =>
                  setFoodForm({
                    ...foodForm,
                    price: e.target.value,
                  })
                }
                placeholder="Enter price"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={closeFoodModal}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
              >
                {foodEditMode ? "Save Changes" : "Add Food Item"}
              </button>
            </div>

          </form>
        </Modal>
      )}

    </div>
  );
}

// REUSABLE MODAL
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

// REUSABLE STATISTICS CARD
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
