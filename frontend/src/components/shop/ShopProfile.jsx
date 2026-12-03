
import { useEffect, useState } from "react";
import {
  Store,
  MapPin,
  Phone,
  Clock,
  Camera,
  Save,
  Pencil,
  CheckCircle2,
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
  openingTime: "09:00",
  closingTime: "22:00",
  coverImage: "",
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-50";

function ProfileField({ label, name, value, onChange, type = "text", placeholder = "" }) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-semibold text-gray-700">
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

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setProfile({ ...defaultProfile, ...JSON.parse(stored) });
      }
    } catch (error) {
      console.error("Could not load shop profile:", error);
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfile((previous) => ({ ...previous, [name]: value }));
    setSaved(false);
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please select an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProfile((previous) => ({
        ...previous,
        coverImage: reader.result,
      }));
      setSaved(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (event) => {
    event.preventDefault();

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      setSaved(true);
    } catch (error) {
      console.error("Could not save shop profile:", error);
      alert("Unable to save. Try using a smaller image.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Shop</h1>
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
        {/* Cover image */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="relative h-48 bg-gradient-to-r from-green-800 to-green-600 sm:h-56">
            {profile.coverImage && (
              <img
                src={profile.coverImage}
                alt="Shop cover"
                className="h-full w-full object-cover"
              />
            )}

            <label className="absolute bottom-4 right-4 flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-gray-800 shadow-lg hover:bg-gray-50">
              <Camera size={17} />
              Change Cover
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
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
                {profile.shopType === "home-kitchen" ? "Home Kitchen" : "Cloud Kitchen"}
              </p>
            </div>
          </div>
        </section>

        {/* Basic details */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <Store size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Basic Information</h2>
              <p className="text-xs text-gray-400">Your kitchen's public details</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <ProfileField label="Shop Name" name="shopName" value={profile.shopName} onChange={handleChange} placeholder="Enter shop name" />
            <ProfileField label="Owner Name" name="ownerName" value={profile.ownerName} onChange={handleChange} placeholder="Enter owner name" />

            <div className="space-y-2">
              <label htmlFor="shopType" className="text-sm font-semibold text-gray-700">Kitchen Type</label>
              <select
                id="shopType"
                name="shopType"
                value={profile.shopType}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="cloud-kitchen">Cloud Kitchen</option>
                <option value="home-kitchen">Home Kitchen</option>
              </select>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="description" className="text-sm font-semibold text-gray-700">Description</label>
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
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <Phone size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Contact Details</h2>
              <p className="text-xs text-gray-400">Your business contact information</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <ProfileField label="Mobile Number" name="phone" value={profile.phone} onChange={handleChange} placeholder="Enter mobile number" />
            <ProfileField label="Email Address" name="email" value={profile.email} onChange={handleChange} type="email" placeholder="Enter email address" />
          </div>
        </section>

        {/* Address */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <MapPin size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Kitchen Address</h2>
              <p className="text-xs text-gray-400">Your kitchen's registered location</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="address" className="text-sm font-semibold text-gray-700">Full Address</label>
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

            <ProfileField label="City" name="city" value={profile.city} onChange={handleChange} placeholder="City" />
            <ProfileField label="State" name="state" value={profile.state} onChange={handleChange} placeholder="State" />
            <ProfileField label="PIN Code" name="pincode" value={profile.pincode} onChange={handleChange} placeholder="6-digit PIN code" />
          </div>
        </section>

        {/* Operating hours */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <Clock size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Operating Hours</h2>
              <p className="text-xs text-gray-400">Set your regular kitchen timings</p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <ProfileField label="Opening Time" name="openingTime" value={profile.openingTime} onChange={handleChange} type="time" />
            <ProfileField label="Closing Time" name="closingTime" value={profile.closingTime} onChange={handleChange} type="time" />
          </div>
        </section>

        {/* Save */}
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
