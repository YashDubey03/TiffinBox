import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  ImagePlus,
  X,
  Plus,
  IndianRupee,
  Utensils,
  CheckCircle2,
} from "lucide-react";
import api from "../../api/axiosInstance";

const initialForm = {
  name: "",
  category: "",
  description: "",
  price: "",
  foodType: "veg",
  isAvailable: true,
};

export default function AddFoodItem() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const shopId = localStorage.getItem("shopId");

  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  // Fetch existing categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      if (!shopId) {
        setApiError("Shop ID not found. Please log in again.");
        setLoadingCategories(false);
        return;
      }

      try {
        const response = await api.get(`/shop/${shopId}/categories`);

        const categoryList =
          response.data.categories ||
          response.data.data?.categories ||
          [];

        setCategories(categoryList);
      } catch (error) {
        console.error("Fetch Categories Error:", error);

        setApiError(
          error.response?.data?.message ||
            "Unable to load categories."
        );
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, [shopId]);

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setApiError("");
  };

  // Find category by name, ignoring capitalization and extra spaces
  const findExistingCategory = (categoryName) => {
    const normalizedName = categoryName.trim().toLowerCase();

    return categories.find(
      (category) =>
        category.name.trim().toLowerCase() === normalizedName
    );
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((previous) => ({
        ...previous,
        image: "Please select a valid image.",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        image: "Image size must be less than 5 MB.",
      }));
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(file);
    setImagePreview(URL.createObjectURL(file));

    setErrors((previous) => ({
      ...previous,
      image: "",
    }));
  };

  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(null);
    setImagePreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Food item name is required.";
    } else if (form.name.trim().length > 80) {
      newErrors.name = "Food name cannot exceed 80 characters.";
    }

    if (!form.category.trim()) {
      newErrors.category = "Please enter or select a category.";
    } else if (form.category.trim().length > 50) {
      newErrors.category = "Category name cannot exceed 50 characters.";
    }

    if (
      !form.price ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) < 1
    ) {
      newErrors.price = "Enter a valid price of at least ₹1.";
    }

    if (form.description.length > 500) {
      newErrors.description = "Description cannot exceed 500 characters.";
    }

    if (!image) {
      newErrors.image = "Please upload a food image.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    if (!shopId) {
      setApiError("Shop ID not found. Please log in again.");
      return;
    }

    setLoading(true);
    setApiError("");

    try {
      const formData = new FormData();

      formData.append("name", form.name.trim());
      formData.append("description", form.description.trim());
      formData.append("price", Number(form.price));
      formData.append("foodType", form.foodType);
      formData.append("isAvailable", String(form.isAvailable));
      formData.append("image", image);

      // Existing category -> send categoryId.
      // New category -> send categoryName.
      const existingCategory = findExistingCategory(form.category);

      if (existingCategory) {
        if (!existingCategory.isActive) {
          setApiError(
            "This category is inactive. Activate it before adding food."
          );
          setLoading(false);
          return;
        }

        formData.append("categoryId", existingCategory._id);
      } else {
        formData.append("categoryName", form.category.trim());
      }

      console.log("Creating food item...");
      console.log("Shop ID:", shopId);
      console.log("Category:", existingCategory || form.category);

      const response = await api.post(
        `/shop/${shopId}/food-items`,
        formData
      );

      console.log("Food Item Created:", response.data);

      setSuccess(true);

      // Redirect after successful backend save
      setTimeout(() => {
        navigate("/owner/menu");
      }, 1200);
    } catch (error) {
      console.error("Create Food Item Error:", error);

      setApiError(
        error.response?.data?.message ||
          "Unable to add food item. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const labelClass = "text-sm font-medium text-gray-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/owner/menu")}
          className="rounded-lg border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Add Food Item
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Add a new dish to your shop menu.
          </p>
        </div>
      </div>

      {/* Success */}
      {success && (
        <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
          <CheckCircle2 className="mt-0.5 text-green-700" size={20} />

          <div>
            <p className="font-semibold text-green-800">
              Food item added successfully!
            </p>

            <p className="mt-1 text-sm text-green-700">
              Your food item has been saved to the database.
              Redirecting to your menu...
            </p>
          </div>
        </div>
      )}

      {/* API Error */}
      {apiError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2.5 text-green-700">
              <Utensils size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Basic Information
              </h2>

              <p className="text-xs text-gray-500">
                Enter the details of your food item.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>
                Food Item Name *
              </label>

              <input
                value={form.name}
                maxLength={80}
                onChange={(e) =>
                  updateField("name", e.target.value)
                }
                placeholder="e.g. Paneer Butter Masala"
                className={inputClass}
              />

              {errors.name && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>
                Food Category *
              </label>

              <input
                list="food-category-options"
                value={form.category}
                maxLength={50}
                onChange={(e) =>
                  updateField("category", e.target.value)
                }
                placeholder={
                  loadingCategories
                    ? "Loading categories..."
                    : "Select or enter a category"
                }
                disabled={loadingCategories}
                className={inputClass}
              />

              <datalist id="food-category-options">
                {categories.map((category) => (
                  <option
                    key={category._id}
                    value={category.name}
                  />
                ))}
              </datalist>

              <p className="mt-1 text-xs text-gray-400">
                Select an existing category or type a new one.
                A new category will be created automatically.
              </p>

              {errors.category && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.category}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>
                Food Description
              </label>

              <textarea
                rows={4}
                maxLength={500}
                value={form.description}
                onChange={(e) =>
                  updateField("description", e.target.value)
                }
                placeholder="Describe taste, ingredients and portion size..."
                className={inputClass}
              />

              <div className="mt-1 flex justify-between">
                {errors.description && (
                  <p className="text-xs text-red-600">
                    {errors.description}
                  </p>
                )}

                <span className="ml-auto text-xs text-gray-400">
                  {form.description.length}/500
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Food Image */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-900">
              Food Image
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Upload a clear image of your dish. Maximum size 5 MB.
            </p>
          </div>

          {imagePreview ? (
            <div className="relative max-w-sm overflow-hidden rounded-xl border border-gray-200">
              <img
                src={imagePreview}
                alt="Food preview"
                className="h-56 w-full object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow hover:bg-red-50"
              >
                <X size={17} />
              </button>

              <div className="p-3 text-sm text-gray-600">
                {image?.name}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 px-5 py-12 text-center transition hover:border-green-500 hover:bg-green-50/50"
            >
              <ImagePlus size={35} className="text-green-700" />

              <p className="mt-3 font-medium text-gray-800">
                Click to upload food image
              </p>

              <p className="mt-1 text-xs text-gray-500">
                PNG, JPG or WEBP
              </p>

              <span className="mt-4 rounded-lg bg-green-700 px-4 py-2 text-sm font-medium text-white">
                <Upload size={15} className="mr-2 inline" />
                Choose Image
              </span>
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImage}
            className="hidden"
          />

          {errors.image && (
            <p className="mt-2 text-xs text-red-600">
              {errors.image}
            </p>
          )}
        </section>

        {/* Pricing */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-900">
              Pricing
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Set the selling price of your food item.
            </p>
          </div>

          <div className="max-w-sm">
            <label className={labelClass}>
              Regular Price (₹) *
            </label>

            <div className="relative">
              <IndianRupee
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="number"
                min="1"
                step="0.01"
                value={form.price}
                onChange={(e) =>
                  updateField("price", e.target.value)
                }
                placeholder="120"
                className={`${inputClass} pl-9`}
              />
            </div>

            {errors.price && (
              <p className="mt-1 text-xs text-red-600">
                {errors.price}
              </p>
            )}
          </div>
        </section>

        {/* Food Type */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-5 font-semibold text-gray-900">
            Food Preferences
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>
                Food Type *
              </label>

              <select
                value={form.foodType}
                onChange={(e) =>
                  updateField("foodType", e.target.value)
                }
                className={inputClass}
              >
                <option value="veg">Vegetarian</option>
                <option value="non-veg">Non-Vegetarian</option>
              </select>
            </div>
          </div>
        </section>

        {/* Availability */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-4 font-semibold text-gray-900">
            Availability
          </h2>

          <label className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-sm font-medium text-gray-800">
                Available for Orders
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Customers can order this item when enabled.
              </p>
            </div>

            <input
              type="checkbox"
              checked={form.isAvailable}
              onChange={(e) =>
                updateField("isAvailable", e.target.checked)
              }
              className="h-5 w-5 accent-green-700"
            />
          </label>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/owner/menu")}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading || success}
            className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Plus size={18} />
            {loading ? "Adding Food Item..." : "Add Food Item"}
          </button>
        </div>
      </form>
    </div>
  );
}