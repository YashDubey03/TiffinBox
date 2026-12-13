
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  Eye,
  EyeOff,
  Globe,
  Lock,
  LogOut,
  Moon,
  Palette,
  Save,
  ShieldCheck,
  Smartphone,
  Sun,
  User,
  Utensils,
  Mail,
  MessageSquare,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const DEFAULT_SETTINGS = {
  appearance: "light",
  language: "English",
  emailNotifications: true,
  smsNotifications: false,
  pushNotifications: true,
  orderUpdates: true,
  deliveryUpdates: true,
  offers: false,
  newsletter: false,
  profileVisibility: "private",
  personalizedRecommendations: true,
};

function getSavedSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("tiffinbox_user_settings"));
    return { ...DEFAULT_SETTINGS, ...(saved || {}) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function SettingToggle({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
        <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-green-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <div className="rounded-xl bg-green-50 p-2.5 text-green-700">
        <Icon size={19} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>
    </div>
  );
}

export default function UserSettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState(getSavedSettings);
  const [savedMessage, setSavedMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("tiffinbox_user_settings", JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({ ...previous, [key]: value }));
    setSavedMessage("");
  };

  const saveSettings = () => {
    localStorage.setItem("tiffinbox_user_settings", JSON.stringify(settings));
    setSavedMessage("Your preferences have been saved.");
    setTimeout(() => setSavedMessage(""), 3000);
  };

  const changePassword = (event) => {
    event.preventDefault();
    setPasswordMessage("");

    if (!passwords.current || !passwords.newPassword || !passwords.confirm) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setPasswordMessage("Your new password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      setPasswordMessage("New password and confirmation do not match.");
      return;
    }

    setPasswordMessage(
      "Demo only: password validation passed. Connect a backend to update it securely."
    );
    setPasswords({ current: "", newPassword: "", confirm: "" });
  };

  const handleLogout = () => {
    localStorage.removeItem("tiffinbox_user");
    navigate("/login");
  };

  const handleDeleteDemoData = () => {
    const confirmed = window.confirm(
      "Clear your saved TiffinBox settings from this browser?"
    );

    if (!confirmed) return;

    localStorage.removeItem("tiffinbox_user_settings");
    setSettings(DEFAULT_SETTINGS);
    setSavedMessage("Settings have been reset.");
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] text-gray-800">
      {/* Header */}
      {/* <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white">
              <Utensils size={22} />
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <Link
            to="/user/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-green-700"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page title */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-green-700">MY ACCOUNT</p>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Settings
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your preferences, notifications and account security.
          </p>
        </div>

        {savedMessage && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
            <CheckCircle2 size={18} />
            {savedMessage}
          </div>
        )}

        <div className="grid items-start gap-7 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-800">
                <User size={23} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">My Account</h3>
                <p className="text-xs text-gray-500">Customer preferences</p>
              </div>
            </div>

            <nav className="mt-4 space-y-1 text-sm">
              {[
                { label: "My Profile", path: "/user/profile", icon: User },
                { label: "Addresses", path: "/user/addresses", icon: Globe },
                { label: "My Orders", path: "/user/orders", icon: Utensils },
                { label: "Notifications", path: "/user/notifications", icon: Bell },
                { label: "Settings", path: "/user/settings", icon: Lock },
              ].map(({ label, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center justify-between rounded-xl px-3 py-3 transition ${
                    path === "/user/settings"
                      ? "bg-green-50 font-bold text-green-800"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={17} />
                    {label}
                  </span>
                  <ChevronRight size={15} />
                </Link>
              ))}
            </nav>
          </aside>

          {/* Settings content */}
          <div className="space-y-6">
            {/* Appearance */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                icon={Palette}
                title="Appearance & Preferences"
                description="Customize how TiffinBox looks and feels."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Appearance
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: "light", label: "Light", icon: Sun },
                      { value: "dark", label: "Dark", icon: Moon },
                    ].map(({ value, label, icon: Icon }) => (
                      <button
                        key={value}
                        onClick={() => updateSetting("appearance", value)}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold ${
                          settings.appearance === value
                            ? "border-green-600 bg-green-50 text-green-800"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <Icon size={17} />
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-gray-400">
                    Appearance selection is saved as a preference; global dark
                    mode styling can be added later.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Language
                  </label>
                  <select
                    value={settings.language}
                    onChange={(e) => updateSetting("language", e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Notifications */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                icon={Bell}
                title="Notification Preferences"
                description="Choose which updates you want to receive."
              />

              <div className="divide-y divide-gray-100">
                <SettingToggle
                  title="Email Notifications"
                  description="Receive updates and account information by email."
                  checked={settings.emailNotifications}
                  onChange={(value) => updateSetting("emailNotifications", value)}
                />
                <SettingToggle
                  title="SMS Notifications"
                  description="Receive important updates through text messages."
                  checked={settings.smsNotifications}
                  onChange={(value) => updateSetting("smsNotifications", value)}
                />
                <SettingToggle
                  title="Push Notifications"
                  description="Receive notifications on supported devices."
                  checked={settings.pushNotifications}
                  onChange={(value) => updateSetting("pushNotifications", value)}
                />
                <SettingToggle
                  title="Order Updates"
                  description="Get order confirmation and preparation updates."
                  checked={settings.orderUpdates}
                  onChange={(value) => updateSetting("orderUpdates", value)}
                />
                <SettingToggle
                  title="Delivery Updates"
                  description="Get delivery status and tracking notifications."
                  checked={settings.deliveryUpdates}
                  onChange={(value) => updateSetting("deliveryUpdates", value)}
                />
                <SettingToggle
                  title="Offers & Promotions"
                  description="Hear about discounts, coupons and special offers."
                  checked={settings.offers}
                  onChange={(value) => updateSetting("offers", value)}
                />
                <SettingToggle
                  title="Newsletter"
                  description="Receive occasional TiffinBox news and updates."
                  checked={settings.newsletter}
                  onChange={(value) => updateSetting("newsletter", value)}
                />
              </div>
            </section>

            {/* Privacy */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                icon={ShieldCheck}
                title="Privacy & Personalization"
                description="Control how your account information is used."
              />

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Profile visibility
                </label>
                <select
                  value={settings.profileVisibility}
                  onChange={(e) =>
                    updateSetting("profileVisibility", e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500 sm:max-w-sm"
                >
                  <option value="private">Private</option>
                  <option value="public">Public</option>
                </select>
                <p className="mt-2 text-xs text-gray-400">
                  This is a saved demo preference. Actual visibility controls
                  require backend support.
                </p>
              </div>

              <div className="mt-3 divide-y divide-gray-100 border-t border-gray-100">
                <SettingToggle
                  title="Personalized Recommendations"
                  description="Use your food preferences to suggest meals you may enjoy."
                  checked={settings.personalizedRecommendations}
                  onChange={(value) =>
                    updateSetting("personalizedRecommendations", value)
                  }
                />
              </div>
            </section>

            {/* Password */}
            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                icon={Lock}
                title="Change Password"
                description="Update your account password."
              />

              <form onSubmit={changePassword} className="space-y-4">
                {[
                  { key: "current", label: "Current Password" },
                  { key: "newPassword", label: "New Password" },
                  { key: "confirm", label: "Confirm New Password" },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      {label}
                    </label>
                    <div className="relative">
                      <input
                        required
                        type={showPassword ? "text" : "password"}
                        value={passwords[key]}
                        onChange={(e) =>
                          setPasswords((previous) => ({
                            ...previous,
                            [key]: e.target.value,
                          }))
                        }
                        placeholder={`Enter ${label.toLowerCase()}`}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 text-sm outline-none focus:border-green-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                ))}

                {passwordMessage && (
                  <p className="flex items-start gap-2 text-xs leading-5 text-gray-600">
                    <AlertCircle size={15} className="mt-0.5 shrink-0" />
                    {passwordMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="rounded-xl border border-green-700 px-5 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
                >
                  Validate Password Change
                </button>
              </form>
              <p className="mt-3 text-xs text-gray-400">
                Frontend demo only. No actual password is changed or stored.
              </p>
            </section>

            {/* Account actions */}
            <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm sm:p-6">
              <SectionHeading
                icon={Smartphone}
                title="Account Actions"
                description="Manage your current browser session and demo preferences."
              />

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Reset saved preferences
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Restore the default settings on this browser.
                  </p>
                </div>
                <button
                  onClick={handleDeleteDemoData}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  <Trash2 size={16} /> Reset Settings
                </button>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-bold text-red-600">
                    Logout from TiffinBox
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    End your current demo session on this browser.
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </section>

            {/* Save */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">
                Your preferences are stored locally in this browser.
              </p>
              <button
                onClick={saveSettings}
                className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
              >
                <Save size={17} /> Save Preferences
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
