
import { useEffect, useState } from "react";
import {
  Store,
  MapPin,
  Phone,
  Clock,
  Camera,
  Save,
  CheckCircle2,
  FileImage,
  Trash2,
  Upload,
  Image as ImageIcon,
} from "lucide-react";

const STORAGE_KEY = "tiffinbox_shop_profile";

const defaultProfile = {
  shopName: "Maa Ki Rasoi",
  ownerName: "Kitchen Owner",
  shopType: "cloud-kitchen",
  description: "Fresh homemade meals prepared with quality ingredients.",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  deliveryLocations: [],
  openingTime: "09:00",
  closingTime: "22:00",
  kitchenImage: {
    url: "",
    publicId: "",
  },
  licenceImage: {
    url: "",
    publicId: "",
  },
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-50";

function ProfileField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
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
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

export default function ShopProfile() {
  const [profile, setProfile] = useState(defaultProfile);
  const [saved, setSaved] = useState(false);
  const [newLocation, setNewLocation] = useState("");

  const [kitchenFile, setKitchenFile] = useState(null);
  const [licenceFile, setLicenceFile] = useState(null);

  const [kitchenPreview, setKitchenPreview] = useState("");
  const [licencePreview, setLicencePreview] = useState("");

  // Load existing profile
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsedData = JSON.parse(stored);

        setProfile({
          ...defaultProfile,
          ...parsedData,

          deliveryLocations: Array.isArray(
            parsedData.deliveryLocations
          )
            ? parsedData.deliveryLocations
            : [],

          kitchenImage: {
            ...defaultProfile.kitchenImage,
            ...(typeof parsedData.kitchenImage === "string"
              ? { url: parsedData.kitchenImage }
              : parsedData.kitchenImage || {}),
          },

          licenceImage: {
            ...defaultProfile.licenceImage,
            ...(typeof parsedData.licenceImage === "string"
              ? { url: parsedData.licenceImage }
              : parsedData.licenceImage || {}),
          },
        });
      }
    } catch (error) {
      console.error("Could not load shop profile:", error);
    }
  }, []);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  };

  // Add delivery location
  const handleAddLocation = () => {
    const location = newLocation.trim();

    if (!location) return;

    const alreadyExists = profile.deliveryLocations.some(
      (item) => item.toLowerCase() === location.toLowerCase()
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
  };

  // Remove delivery location
  const handleRemoveLocation = (index) => {
    setProfile((previous) => ({
      ...previous,
      deliveryLocations: previous.deliveryLocations.filter(
        (_, i) => i !== index
      ),
    }));

    setSaved(false);
  };

  // Handle image selection
  const handleImage = (event, imageType) => {
    const file = event.target.files?.[0];

    if (!file) return;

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
      } else {
        setLicenceFile(file);
        setLicencePreview(reader.result);
      }

      setSaved(false);
    };

    reader.onerror = () => {
      alert("Could not read the selected image.");
    };

    reader.readAsDataURL(file);
  };

  // Remove selected image
  const handleRemoveImage = (imageType) => {
    if (imageType === "kitchenImage") {
      setKitchenFile(null);
      setKitchenPreview("");

      setProfile((previous) => ({
        ...previous,
        kitchenImage: {
          url: "",
          publicId: "",
        },
      }));
    } else {
      setLicenceFile(null);
      setLicencePreview("");

      setProfile((previous) => ({
        ...previous,
        licenceImage: {
          url: "",
          publicId: "",
        },
      }));
    }

    setSaved(false);
  };

  // Save profile
  const handleSave = (event) => {
    event.preventDefault();

    try {
      const updatedProfile = {
        ...profile,

        kitchenImage: {
          ...profile.kitchenImage,
          url: kitchenPreview || profile.kitchenImage.url,
        },

        licenceImage: {
          ...profile.licenceImage,
          url: licencePreview || profile.licenceImage.url,
        },
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedProfile)
      );

      setProfile(updatedProfile);

      console.log("Shop Profile Updated Successfully!");
      console.log("Updated Shop Profile Data:", updatedProfile);
      console.table(updatedProfile);

      setSaved(true);

      setKitchenFile(null);
      setLicenceFile(null);

    } catch (error) {
      console.error("Could not save shop profile:", error);
      alert("Unable to save. Try using smaller images.");
    }
  };

  const currentKitchenImage =
    kitchenPreview || profile.kitchenImage?.url;

  const currentLicenceImage =
    licencePreview || profile.licenceImage?.url;

  return (
    <div className="space-y-6">

      {/* Heading */}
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

      <form onSubmit={handleSave} className="space-y-6">

        {/* Kitchen Cover Image */}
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
                onChange={(e) =>
                  handleImage(e, "kitchenImage")
                }
                className="hidden"
              />
            </label>

            {currentKitchenImage && (
              <button
                type="button"
                onClick={() =>
                  handleRemoveImage("kitchenImage")
                }
                className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-bold text-red-600 shadow-lg hover:bg-red-50"
              >
                <Trash2 size={16} />
                Remove
              </button>
            )}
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

        {/* Basic Information */}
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
            />

            <ProfileField
              label="Owner Name"
              name="ownerName"
              value={profile.ownerName}
              onChange={handleChange}
              placeholder="Enter owner name"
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
              />

              <p className="text-right text-xs text-gray-400">
                {profile.description.length}/500
              </p>
            </div>

            {/* Delivery Locations */}
            <div className="space-y-3 sm:col-span-2">

              <label className="block text-sm font-semibold text-gray-700">
                Delivery Locations
              </label>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) =>
                    setNewLocation(e.target.value)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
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

        {/* Contact Details */}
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
            />

            <ProfileField
              label="Email Address"
              name="email"
              value={profile.email}
              onChange={handleChange}
              type="email"
              placeholder="Enter email address"
            />
          </div>
        </section>

        {/* Kitchen Address */}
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
              />
            </div>

            <ProfileField
              label="City"
              name="city"
              value={profile.city}
              onChange={handleChange}
              placeholder="City"
            />

            <ProfileField
              label="State"
              name="state"
              value={profile.state}
              onChange={handleChange}
              placeholder="State"
            />

            <ProfileField
              label="PIN Code"
              name="pincode"
              value={profile.pincode}
              onChange={handleChange}
              placeholder="6-digit PIN code"
            />
          </div>
        </section>

        {/* Operating Hours */}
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
            />

            <ProfileField
              label="Closing Time"
              name="closingTime"
              value={profile.closingTime}
              onChange={handleChange}
              type="time"
            />
          </div>
        </section>

        {/* Licence Image */}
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

                  <div className="flex gap-2">

                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
                      <Upload size={16} />
                      Change

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImage(e, "licenceImage")
                        }
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemoveImage("licenceImage")
                      }
                      className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>

                  </div>
                </div>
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
                    onChange={(e) =>
                      handleImage(e, "licenceImage")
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
        </section>

        {/* Save Changes */}
        <div className="flex flex-col justify-end gap-3 sm:flex-row">

          {saved && (
            <span className="flex items-center justify-center gap-2 text-sm font-semibold text-green-700">
              <CheckCircle2 size={18} />
              Changes saved in this browser
            </span>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-7 py-3.5 text-sm font-bold text-white hover:bg-green-800"
          >
            <Save size={18} />
            Save Changes
          </button>

        </div>

      </form>
    </div>
  );
}
