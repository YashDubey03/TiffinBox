
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  ImagePlus,
  X,
  Plus,
  IndianRupee,
  Utensils,
  Clock,
  CheckCircle2,
} from "lucide-react";

const initialForm = {
  name: "",
  category: "",
  description: "",
  price: "",
  discountPrice: "",
  preparationTime: "20",
  mealType: "Lunch",
  foodType: "Veg",
  available: true,
  featured: false,
  ingredients: "",
  tags: [],
};

const availableTags = [
  "Homemade",
  "Healthy",
  "Bestseller",
  "Spicy",
  "Low Oil",
  "High Protein",
  "Jain",
];

export default function AddFoodItem() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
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

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
    setErrors((previous) => ({ ...previous, image: "" }));
  };

  const removeImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImage(null);
    setImagePreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const toggleTag = (tag) => {
    setForm((previous) => ({
      ...previous,
      tags: previous.tags.includes(tag)
        ? previous.tags.filter((item) => item !== tag)
        : [...previous.tags, tag],
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Food item name is required.";
    if (!form.category) newErrors.category = "Please select a category.";

    if (
      !form.price ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0
    ) {
      newErrors.price = "Enter a valid price greater than zero.";
    }

    if (
      form.discountPrice &&
      (!Number.isFinite(Number(form.discountPrice)) ||
        Number(form.discountPrice) <= 0 ||
        Number(form.discountPrice) >= Number(form.price))
    ) {
      newErrors.discountPrice =
        "Discount price must be less than the regular price.";
    }

    if (!form.description.trim()) {
      newErrors.description = "Please add a food description.";
    }

    if (!image) newErrors.image = "Please upload a food image.";

    if (
      !form.preparationTime ||
      Number(form.preparationTime) <= 0
    ) {
      newErrors.preparationTime = "Enter a valid preparation time.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const foodItem = {
      id: `FOOD-${Date.now()}`,
      ...form,
      price: Number(form.price),
      discountPrice: form.discountPrice
        ? Number(form.discountPrice)
        : null,
      preparationTime: Number(form.preparationTime),
      ingredients: form.ingredients
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      imageName: image.name,
      createdAt: new Date().toISOString(),
    };

    // Demo only: saves text data in browser storage.
    // Image upload and database persistence need backend integration.
    const existingItems = JSON.parse(
      localStorage.getItem("tiffinbox_food_items") || "[]"
    );

    localStorage.setItem(
      "tiffinbox_food_items",
      JSON.stringify([...existingItems, foodItem])
    );

    setSuccess(true);
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const labelClass = "text-sm font-medium text-gray-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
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

      {success && (
        <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
          <CheckCircle2 className="mt-0.5 text-green-700" size={20} />
          <div className="flex-1">
            <p className="font-semibold text-green-800">
              Food item saved in this browser!
            </p>
            <p className="mt-1 text-sm text-green-700">
              This is a frontend demo. The image and food item are not yet
              uploaded to your backend.
            </p>
            <button
              type="button"
              onClick={() => navigate("/owner/menu")}
              className="mt-3 text-sm font-semibold text-green-800 underline"
            >
              Go to Manage Food Items
            </button>
          </div>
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
              <label className={labelClass}>Food Item Name *</label>
              <input
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="e.g. Paneer Butter Masala"
                className={inputClass}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Food Category *</label>
              <select
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className={inputClass}
              >
                <option value="">Select category</option>
                <option value="North Indian">North Indian</option>
                <option value="South Indian">South Indian</option>
                <option value="Thali">Thali</option>
                <option value="Rice">Rice & Biryani</option>
                <option value="Roti">Roti & Paratha</option>
                <option value="Snacks">Snacks</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Beverages">Beverages</option>
                <option value="Desserts">Desserts</option>
                <option value="Other">Other</option>
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.category}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Food Description *</label>
              <textarea
                rows={4}
                maxLength={500}
                value={form.description}
                onChange={(e) =>
                  updateField("description", e.target.value)
                }
                placeholder="Describe taste, ingredients, portion size and preparation..."
                className={inputClass}
              />
              <div className="mt-1 flex justify-between">
                {errors.description ? (
                  <p className="text-xs text-red-600">
                    {errors.description}
                  </p>
                ) : (
                  <span />
                )}
                <span className="text-xs text-gray-400">
                  {form.description.length}/500
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Food Image */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-900">Food Image</h2>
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
              <div className="p-3 text-sm text-gray-600">{image?.name}</div>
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
            <p className="mt-2 text-xs text-red-600">{errors.image}</p>
          )}
        </section>

        {/* Pricing */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-900">
              Pricing & Preparation
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Set the selling price and preparation time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label className={labelClass}>Regular Price (₹) *</label>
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
                  onChange={(e) => updateField("price", e.target.value)}
                  placeholder="120"
                  className={`${inputClass} pl-9`}
                />
              </div>
              {errors.price && (
                <p className="mt-1 text-xs text-red-600">{errors.price}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Discount Price (₹)</label>
              <div className="relative">
                <IndianRupee
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={form.discountPrice}
                  onChange={(e) =>
                    updateField("discountPrice", e.target.value)
                  }
                  placeholder="Optional"
                  className={`${inputClass} pl-9`}
                />
              </div>
              {errors.discountPrice && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.discountPrice}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Preparation Time (min) *</label>
              <div className="relative">
                <Clock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="number"
                  min="1"
                  value={form.preparationTime}
                  onChange={(e) =>
                    updateField("preparationTime", e.target.value)
                  }
                  className={`${inputClass} pl-9`}
                />
              </div>
              {errors.preparationTime && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.preparationTime}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Food Preferences */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-5 font-semibold text-gray-900">
            Food Preferences
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Meal Type</label>
              <select
                value={form.mealType}
                onChange={(e) => updateField("mealType", e.target.value)}
                className={inputClass}
              >
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snacks</option>
                <option>All Day</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Food Type</label>
              <select
                value={form.foodType}
                onChange={(e) => updateField("foodType", e.target.value)}
                className={inputClass}
              >
                <option value="Veg">Vegetarian</option>
                <option value="Non-Veg">Non-Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Jain">Jain</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Ingredients</label>
              <input
                value={form.ingredients}
                onChange={(e) => updateField("ingredients", e.target.value)}
                placeholder="Paneer, onion, tomato, cream..."
                className={inputClass}
              />
              <p className="mt-1 text-xs text-gray-400">
                Separate ingredients with commas.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <label className={labelClass}>Food Tags</label>
            <div className="mt-3 flex flex-wrap gap-2">
              {availableTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    form.tags.includes(tag)
                      ? "border-green-600 bg-green-50 text-green-800"
                      : "border-gray-200 text-gray-600 hover:border-green-400"
                  }`}
                >
                  {form.tags.includes(tag) ? "✓ " : "+ "}
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Availability */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-4 font-semibold text-gray-900">
            Availability & Visibility
          </h2>

          <label className="flex items-center justify-between gap-4 border-b border-gray-100 py-4">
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
              checked={form.available}
              onChange={(e) => updateField("available", e.target.checked)}
              className="h-5 w-5 accent-green-700"
            />
          </label>

          <label className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="text-sm font-medium text-gray-800">
                Mark as Featured
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Highlight this item in your shop.
              </p>
            </div>
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => updateField("featured", e.target.checked)}
              className="h-5 w-5 accent-green-700"
            />
          </label>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/owner/menu")}
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white hover:bg-green-800"
          >
            <Plus size={18} />
            Add Food Item
          </button>
        </div>
      </form>
    </div>
  );
}