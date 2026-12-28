import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

import {
  Store,
  MapPin,
  Phone,
  Clock,
  Camera,
  Save,
  CheckCircle2,
  FileImage,
  Upload,
  Image as ImageIcon,
} from "lucide-react";

// ==========================================
// DEFAULT PROFILE
// ==========================================

const createDefaultProfile = () => ({
  shopName: "",
  ownerName: "",
  shopType: "cloud-kitchen",
  description: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  deliveryLocations: [],
  openingTime: "",
  closingTime: "",
  kitchenImage: {
    url: "",
    publicId: "",
  },
  licenceImage: {
    url: "",
    publicId: "",
  },
});

// ==========================================
// COMMON INPUT STYLING
// ==========================================

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-50";

// ==========================================
// MAP BACKEND DATA TO FRONTEND PROFILE
// ==========================================

const mapShopToProfile = (shop) => ({
  shopName: shop.shopName || "",
  ownerName: shop.ownerName || "",
  shopType: shop.shopType || "cloud-kitchen",
  description: shop.description || "",

  phone: shop.phone || "",
  email: shop.email || "",

  address: shop.address || "",
  city: shop.city || "",
  state: shop.state || "",
  pincode: shop.pincode || "",

  deliveryLocations: Array.isArray(shop.deliveryLocations)
    ? shop.deliveryLocations
    : [],

  openingTime: shop.openingTime || "",
  closingTime: shop.closingTime || "",

  kitchenImage: shop.kitchenImage || {
    url: "",
    publicId: "",
  },

  licenceImage: shop.licenceImage || {
    url: "",
    publicId: "",
  },
});

// ==========================================
// REUSABLE PROFILE FIELD
// ==========================================

function ProfileField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="text-sm font-semibold text-gray-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value ?? ""}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={inputClass}
      />
    </div>
  );
}

// ==========================================
// SHOP PROFILE COMPONENT
// ==========================================

export default function ShopProfile() {
  const { shopId } = useParams();

  // ========================================
  // STATES
  // ========================================

  const [profile, setProfile] = useState(createDefaultProfile);

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [newLocation, setNewLocation] = useState("");

  // Image states
  const [kitchenFile, setKitchenFile] = useState(null);
  const [licenceFile, setLicenceFile] = useState(null);

  const [kitchenPreview, setKitchenPreview] = useState("");
  const [licencePreview, setLicencePreview] = useState("");

  // ========================================
  // GET SHOP PROFILE
  // GET /api/shop/:shopId/profile
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const fetchShopProfile = async () => {
      if (!shopId) {
        setError("Shop ID is missing. Please open your shop profile using a valid shop ID.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await axiosInstance.get(
          `/shop/${shopId}/profile`
        );

        if (response.data?.success === false) {
          throw new Error(
            response.data.message || "Unable to fetch shop profile."
          );
        }

        const shop = response.data?.shop;

        if (!shop) {
          throw new Error("Shop details were not found in the server response.");
        }

        if (isMounted) {
          setProfile(mapShopToProfile(shop));

          // Clear previous image selections/previews
          setKitchenFile(null);
          setLicenceFile(null);
          setKitchenPreview("");
          setLicencePreview("");

          console.log("SHOP PROFILE FETCHED:", shop);
        }
      } catch (error) {
        console.error("FETCH SHOP PROFILE ERROR:", error);

        if (isMounted) {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Unable to fetch shop profile."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchShopProfile();

    return () => {
      isMounted = false;
    };
  }, [shopId]);

  // ========================================
  // HANDLE INPUT CHANGES
  // ========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
    setError("");
  };

  // ========================================
  // ADD DELIVERY LOCATION
  // ========================================

  const handleAddLocation = () => {
    const location = newLocation.trim();

    if (!location) {
      return;
    }

    const alreadyExists = profile.deliveryLocations.some(
      (item) =>
        item.toLowerCase() === location.toLowerCase()
    );

    if (alreadyExists) {
      alert("This delivery location already exists.");
      return;
    }

    setProfile((previous) => ({
      ...previous,
      deliveryLocations: [
        ...previous.deliveryLocations,
        location,
      ],
    }));

    setNewLocation("");
    setSaved(false);
    setError("");
  };

  // ========================================
  // REMOVE DELIVERY LOCATION
  // ========================================

  const handleRemoveLocation = (index) => {
    setProfile((previous) => ({
      ...previous,
      deliveryLocations: previous.deliveryLocations.filter(
        (_, i) => i !== index
      ),
    }));

    setSaved(false);
  };

  // ========================================
  // HANDLE IMAGE SELECTION AND PREVIEW
  // Actual upload will be connected through
  // separate PATCH APIs.
  // ========================================

  const handleImage = (event, imageType) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (imageType === "kitchenImage") {
        setKitchenFile(file);
        setKitchenPreview(reader.result);
      }

      if (imageType === "licenceImage") {
        setLicenceFile(file);
        setLicencePreview(reader.result);
      }

      setSaved(false);
      setError("");
    };

    reader.onerror = () => {
      alert("Could not read the selected image.");
    };

    reader.readAsDataURL(file);

    // Allow selecting the same file again
    event.target.value = "";
  };

  // ========================================
  // PUT SHOP PROFILE
  // PUT /api/shop/:shopId/profile
  // ========================================



const handleSave = async (event) => {
  event.preventDefault();

  if (!shopId) {
    setError("Shop ID is missing.");
    return;
  }

  try {
    setSaving(true);
    setSaved(false);
    setError("");

    // 1. CREATE FORM DATA
    const formData = new FormData();

    // 2. APPEND ALL TEXT DETAILS
    formData.append("shopName", profile.shopName.trim());
    formData.append("ownerName", profile.ownerName.trim());
    formData.append("shopType", profile.shopType);
    formData.append("description", profile.description.trim());

    formData.append("phone", profile.phone.trim());
    formData.append("email", profile.email.trim());

    formData.append("address", profile.address.trim());
    formData.append("city", profile.city.trim());
    formData.append("state", profile.state.trim());
    formData.append("pincode", profile.pincode.trim());

    formData.append(
      "deliveryLocations",
      JSON.stringify(profile.deliveryLocations)
    );

    formData.append("openingTime", profile.openingTime);
    formData.append("closingTime", profile.closingTime);

    // 3. APPEND KITCHEN IMAGE
    if (kitchenFile) {
      formData.append("kitchenImage", kitchenFile);
    }

    // 4. APPEND LICENCE IMAGE
    if (licenceFile) {
      formData.append("licenceImage", licenceFile);
    }

    // 5. UPDATE EVERYTHING USING ONE API
    const response = await axiosInstance.patch(
      `/shop/${shopId}/my-profile`,
      formData
    );

    if (!response.data?.success) {
      throw new Error(
        response.data?.message || "Profile update failed."
      );
    }

    console.log("SHOP PROFILE UPDATED:", response.data.shop);

    // 6. REFRESH PROFILE DATA
    const refreshedResponse = await axiosInstance.get(
      `/shop/${shopId}/profile`
    );

    const updatedShop = refreshedResponse.data?.shop;

    if (updatedShop) {
      setProfile(mapShopToProfile(updatedShop));
    }

    // 7. CLEAR IMAGE SELECTIONS
    setKitchenFile(null);
    setLicenceFile(null);

    setKitchenPreview("");
    setLicencePreview("");

    // 8. SUCCESS
    setSaved(true);

  } catch (error) {
    console.error("UPDATE SHOP PROFILE ERROR:", error);

    setError(
      error.response?.data?.message ||
      error.message ||
      "Unable to update shop profile."
    );

  } finally {
    setSaving(false);
  }
};
  // IMAGE PREVIEW URLS


  const currentKitchenImage =
    kitchenPreview || profile.kitchenImage?.url || "";

  const currentLicenceImage =
    licencePreview || profile.licenceImage?.url || "";

  // LOADING SCREEN
 

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm font-medium text-gray-500">
          Loading shop profile...
        </p>
      </div>
    );
  }

 
  // SHOP ID MISSING
 
  if (!shopId) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-extrabold text-gray-900">
          My Shop
        </h1>

        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error || "Shop ID is missing."}
        </div>
      </div>
    );
  }

// main ui 

  return (
    <div className="space-y-6">

      
      {/* HEADING */}
      

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">
            My Shop
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your kitchen information and business profile.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
          <CheckCircle2 size={16} />
          Profile Management
        </span>
      </div>

 
      {/* ERROR MESSAGE */}


      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">

        {/* ================================== */}
        {/* KITCHEN COVER IMAGE */}
        {/* ================================== */}

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="relative h-48 bg-gradient-to-r from-green-800 to-green-600 sm:h-56">

            {currentKitchenImage ? (
              <img
                src={currentKitchenImage}
                alt="Kitchen Cover"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-white">
                <Store size={45} />

                <p className="mt-2 text-sm font-medium">
                  Add Your Kitchen Cover Image
                </p>
              </div>
            )}

            <label className="absolute bottom-4 right-4 flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-gray-800 shadow-lg hover:bg-gray-50">
              <Camera size={17} />
              Change Cover

              <input
                type="file"
                accept="image/*"
                onChange={(event) =>
                  handleImage(event, "kitchenImage")
                }
                className="hidden"
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center">

            <div className="-mt-12 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-green-100 text-green-800 shadow-sm">
              <Store size={32} />
            </div>

            <div className="sm:pt-1">
              <h2 className="text-xl font-extrabold text-gray-900">
                {profile.shopName || "Your Kitchen"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {profile.city || "Add your city"} ·{" "}
                {profile.shopType === "home-kitchen"
                  ? "Home Kitchen"
                  : "Cloud Kitchen"}
              </p>

          
            </div>
          </div>
        </section>


        {/* BASIC INFORMATION */}
    

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <Store size={20} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Basic Information
              </h2>

              <p className="text-xs text-gray-400">
                Your kitchen's public details
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <ProfileField
              label="Shop Name"
              name="shopName"
              value={profile.shopName}
              onChange={handleChange}
              placeholder="Enter shop name"
              required
            />

            <ProfileField
              label="Owner Name"
              name="ownerName"
              value={profile.ownerName}
              onChange={handleChange}
              placeholder="Enter owner name"
              required
            />

            <div className="space-y-2">
              <label
                htmlFor="shopType"
                className="text-sm font-semibold text-gray-700"
              >
                Kitchen Type
              </label>

              <select
                id="shopType"
                name="shopType"
                value={profile.shopType}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="cloud-kitchen">
                  Cloud Kitchen
                </option>

                <option value="home-kitchen">
                  Home Kitchen
                </option>
              </select>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label
                htmlFor="description"
                className="text-sm font-semibold text-gray-700"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                rows={4}
                maxLength={500}
                value={profile.description}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Describe your kitchen..."
                required
              />

              <p className="text-right text-xs text-gray-400">
                {profile.description.length}/500
              </p>
            </div>

            {/* DELIVERY LOCATIONS */}

            <div className="space-y-3 sm:col-span-2">

              <label className="block text-sm font-semibold text-gray-700">
                Delivery Locations
              </label>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={newLocation}
                  onChange={(event) =>
                    setNewLocation(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      handleAddLocation();
                    }
                  }}
                  placeholder="Enter area or locality"
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={handleAddLocation}
                  className="shrink-0 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  + Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {profile.deliveryLocations.map(
                  (location, index) => (
                    <div
                      key={`${location}-${index}`}
                      className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700"
                    >
                      <span>{location}</span>

                      <button
                        type="button"
                        onClick={() =>
                          handleRemoveLocation(index)
                        }
                        className="font-bold text-red-500 hover:text-red-700"
                        aria-label={`Remove ${location}`}
                      >
                        ×
                      </button>
                    </div>
                  )
                )}
              </div>

              {profile.deliveryLocations.length === 0 && (
                <p className="text-xs text-gray-400">
                  No delivery locations added yet.
                </p>
              )}

              <p className="text-xs text-gray-500">
                Add all the areas where your kitchen provides delivery.
              </p>
            </div>
          </div>
        </section>

        {/* ================================== */}
        {/* CONTACT DETAILS */}
        {/* ================================== */}

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <Phone size={20} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Contact Details
              </h2>

              <p className="text-xs text-gray-400">
                Your business contact information
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <ProfileField
              label="Mobile Number"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Enter mobile number"
              required
            />

            <ProfileField
              label="Email Address"
              name="email"
              value={profile.email}
              onChange={handleChange}
              type="email"
              placeholder="Enter email address"
              required
            />
          </div>
        </section>

        {/* ================================== */}
        {/* KITCHEN ADDRESS */}
        {/* ================================== */}

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <MapPin size={20} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Kitchen Address
              </h2>

              <p className="text-xs text-gray-400">
                Your kitchen's registered location
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <div className="space-y-2 sm:col-span-2">
              <label
                htmlFor="address"
                className="text-sm font-semibold text-gray-700"
              >
                Full Address
              </label>

              <textarea
                id="address"
                name="address"
                rows={2}
                value={profile.address}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="House number, street, area"
                required
              />
            </div>

            <ProfileField
              label="City"
              name="city"
              value={profile.city}
              onChange={handleChange}
              placeholder="City"
              required
            />

            <ProfileField
              label="State"
              name="state"
              value={profile.state}
              onChange={handleChange}
              placeholder="State"
              required
            />

            <ProfileField
              label="PIN Code"
              name="pincode"
              value={profile.pincode}
              onChange={handleChange}
              placeholder="6-digit PIN code"
              required
            />
          </div>
        </section>

        {/* ================================== */}
        {/* OPERATING HOURS */}
        {/* ================================== */}

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <Clock size={20} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Operating Hours
              </h2>

              <p className="text-xs text-gray-400">
                Set your regular kitchen timings
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <ProfileField
              label="Opening Time"
              name="openingTime"
              value={profile.openingTime}
              onChange={handleChange}
              type="time"
              required
            />

            <ProfileField
              label="Closing Time"
              name="closingTime"
              value={profile.closingTime}
              onChange={handleChange}
              type="time"
              required
            />
          </div>
        </section>

        {/* ================================== */}
        {/* BUSINESS LICENCE IMAGE */}
        {/* ================================== */}

        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <FileImage size={20} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Business Licence
              </h2>

              <p className="text-xs text-gray-400">
                Upload your kitchen's licence document.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-dashed border-gray-200 p-5 sm:p-7">

            {currentLicenceImage ? (
              <div className="space-y-4">

                <div className="relative overflow-hidden rounded-xl bg-gray-50">
                  <img
                    src={currentLicenceImage}
                    alt="Business Licence"
                    className="mx-auto max-h-64 w-full object-contain"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">

                  <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                    <CheckCircle2 size={18} />
                    Licence image selected
                  </div>

                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                    <Upload size={16} />
                    Change

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(event) =>
                        handleImage(event, "licenceImage")
                      }
                      className="hidden"
                    />
                  </label>
                </div>

                {/* {licenceFile && (
                  <p className="text-xs font-medium text-orange-600">
                    New licence selected: {licenceFile.name} (upload pending)
                  </p>
                )} */}
              </div>
            ) : (
              <div className="flex flex-col items-center text-center">

                <div className="rounded-2xl bg-green-50 p-4 text-green-700">
                  <ImageIcon size={32} />
                </div>

                <h3 className="mt-4 font-bold text-gray-800">
                  Upload Business Licence
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Select an image of your licence document.
                </p>

                <label className="mt-5 flex cursor-pointer items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800">
                  <Upload size={17} />
                  Choose Licence Image

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) =>
                      handleImage(event, "licenceImage")
                    }
                    className="hidden"
                  />
                </label>

                <p className="mt-3 text-xs text-gray-400">
                  PNG, JPG or WEBP · Maximum 2 MB
                </p>
              </div>
            )}
          </div>

          {/* <p className="mt-3 text-xs text-gray-500">
            Image selection currently displays a preview only. Uploading the new licence will be handled through a separate API.
          </p> */}
        </section>

        {/* ================================== */}
        {/* IMAGE UPLOAD NOTICE */}
        {/* ================================== */}

        {/* <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-700">
          <strong>Image upload:</strong> Kitchen cover and licence image changes are currently preview-only. Saving your profile will update text details, not upload these images.
        </div> */}

        {/* ================================== */}
        {/* SAVE CHANGES */}
        {/* ================================== */}

        <div className="flex flex-col justify-end gap-3 sm:flex-row">

          {saved && (
            <span className="flex items-center justify-center gap-2 text-sm font-semibold text-green-700">
              <CheckCircle2 size={18} />
              Profile details saved successfully!
            </span>
          )}

          <button
            type="submit"
            disabled={saving || !shopId}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-7 py-3.5 text-sm font-bold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={18} />

            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}