
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  CalendarDays,
  MapPin,
  Camera,
  Edit3,
  Save,
  X,
  ShoppingBag,
  Settings,
  Headphones,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

const STORAGE_KEY = "tiffinbox_user_profile";

const defaultProfile = {
  name: "Yash Dubey",
  email: "yash@example.com",
  phone: "",
  dob: "",
  gender: "Prefer not to say",
  photo: "",
  address: "Add your delivery address",
  city: "",
  pincode: "",
  bio: "",
};

export default function UserProfile() {
  const [profile, setProfile] = useState(defaultProfile);
  const [formData, setFormData] = useState(defaultProfile);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedProfile = localStorage.getItem(STORAGE_KEY);
    const savedUser = localStorage.getItem("tiffinbox_user");

    let userData = {};

    try {
      if (savedUser) userData = JSON.parse(savedUser);
    } catch {
      userData = {};
    }

    let profileData = {};

    try {
      if (savedProfile) profileData = JSON.parse(savedProfile);
    } catch {
      profileData = {};
    }

    const initialProfile = {
      ...defaultProfile,
      ...userData,
      ...profileData,
    };

    setProfile(initialProfile);
    setFormData(initialProfile);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setMessage("Name and email are required.");
      return;
    }

    setProfile(formData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    setEditing(false);
    setMessage("Profile updated successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  const handleCancel = () => {
    setFormData(profile);
    setEditing(false);
    setMessage("");
  };

  const quickLinks = [
    {
      title: "My Orders",
      description: "View your food orders",
      icon: ShoppingBag,
      link: "/user/orders",
    },
    {
      title: "My Addresses",
      description: "Manage delivery addresses",
      icon: MapPin,
      link: "/user/addresses",
    },
    {
      title: "Settings",
      description: "Manage account preferences",
      icon: Settings,
      link: "/user/settings",
    },
    {
      title: "Help & Support",
      description: "Get help with your account",
      icon: Headphones,
      link: "/user/support",
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-gray-50 disabled:text-gray-600";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-xl text-white">
              🍱
            </div>
            <span className="text-xl font-bold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
            <Link to="/user/dashboard" className="hover:text-green-600">
              Home
            </Link>
            <Link to="/user/kitchens" className="hover:text-green-600">
              Kitchens
            </Link>
            <Link to="/user/categories" className="hover:text-green-600">
              Categories
            </Link>
            <Link to="/user/orders" className="hover:text-green-600">
              My Orders
            </Link>
          </nav>

          <Link
            to="/user/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600"
          >
            <ArrowLeft size={17} />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-green-600">
            My Account / Profile
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                My Profile
              </h1>
              <p className="mt-2 text-gray-500">
                Manage your personal information and account details.
              </p>
            </div>

            {!editing && (
              <button
                onClick={() => {
                  setFormData(profile);
                  setEditing(true);
                }}
                className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                <Edit3 size={17} />
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {message && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            {message}
          </div>
        )}

        <div className="grid gap-7 lg:grid-cols-3">
          {/* Profile card */}
          <section className="h-fit rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-green-100 text-green-700">
                  {profile.photo ? (
                    <img
                      src={profile.photo}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User size={48} />
                  )}
                </div>
                {editing && (
                  <div className="absolute bottom-0 right-0 rounded-full bg-green-600 p-2 text-white">
                    <Camera size={16} />
                  </div>
                )}
              </div>

              <h2 className="text-xl font-bold text-gray-900">
                {profile.name || "Your Name"}
              </h2>
              <p className="mt-1 text-sm text-gray-500">{profile.email}</p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                <ShieldCheck size={15} />
                Customer Account
              </div>

              <div className="mt-6 w-full border-t border-gray-100 pt-5 text-left">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Account Information
                </p>
                <div className="flex items-center justify-between py-2 text-sm">
                  <span className="text-gray-500">Phone</span>
                  <span className="font-medium text-gray-800">
                    {profile.phone || "Not added"}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 text-sm">
                  <span className="text-gray-500">Gender</span>
                  <span className="font-medium text-gray-800">
                    {profile.gender}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Personal details */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your basic account details.
                </p>
              </div>
              <User className="text-green-600" size={22} />
            </div>

            <form onSubmit={handleSave}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!editing}
                    placeholder="Enter your full name"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3 top-3.5 text-gray-400"
                    />
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter email"
                      className={`${inputClass} pl-10`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-3 top-3.5 text-gray-400"
                    />
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter phone number"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Date of Birth
                  </label>
                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="absolute left-3 top-3.5 text-gray-400"
                    />
                    <input
                      name="dob"
                      type="date"
                      value={formData.dob}
                      onChange={handleChange}
                      disabled={!editing}
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    disabled={!editing}
                    className={inputClass}
                  >
                    <option>Prefer not to say</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Profile Photo URL
                  </label>
                  <input
                    name="photo"
                    value={formData.photo}
                    onChange={handleChange}
                    disabled={!editing}
                    placeholder="Paste image URL"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-6">
                <h3 className="mb-4 font-semibold text-gray-900">
                  Delivery Address
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Address
                    </label>
                    <input
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="House number, street, area"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      City
                    </label>
                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter city"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      PIN Code
                    </label>
                    <input
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Enter PIN code"
                      maxLength={6}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {editing && (
                <div className="mt-7 flex flex-wrap justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    <X size={17} />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>
                </div>
              )}
            </form>
          </section>
        </div>

        {/* Quick links */}
        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Account Shortcuts
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.link}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
                >
                  <div className="rounded-xl bg-green-50 p-3 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
