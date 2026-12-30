
import { useEffect, useState } from "react";
import {
  Store,
  User,
  Bell,
  ShoppingBag,
  Save,
  Clock,
  ShieldCheck,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

const defaultSettings = {
  shopName: "",
  ownerName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  description: "",
  openingTime: "09:00",
  closingTime: "22:00",
  acceptingOrders: true,
  codEnabled: true,
  onlinePaymentEnabled: true,
  autoAcceptOrders: false,
  emailNotifications: true,
  orderNotifications: true,
  reviewNotifications: true,
};

const sections = [
  { id: "shop", label: "Shop Profile", icon: Store },
  { id: "account", label: "Account", icon: User },
  { id: "orders", label: "Order Preferences", icon: ShoppingBag },
  { id: "hours", label: "Operating Hours", icon: Clock },
  { id: "notifications", label: "Notifications", icon: Bell },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("shop");

  const [settings, setSettings] = useState(defaultSettings);

  const [shopId, setShopId] = useState(
    localStorage.getItem("shopId") || ""
  );

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // GET SHOP ID
  // ==========================================

  const getShopId = async () => {
    const storedShopId = localStorage.getItem("shopId");

    if (storedShopId) {
      setShopId(storedShopId);
      return storedShopId;
    }

    const response = await axiosInstance.get("/shop/my-shops");

    const shops = response.data.shops || [];

    if (!shops.length) {
      throw new Error("No shop found. Please create your shop first.");
    }

    const id = shops[0]._id;

    localStorage.setItem("shopId", id);
    setShopId(id);

    return id;
  };

  // ==========================================
  // FETCH SHOP SETTINGS
  // ==========================================

  const fetchSettings = async (currentShopId) => {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get(
        `/shop/${currentShopId}/settings`
      );

      if (response.data.success) {
        setSettings({
          ...defaultSettings,
          ...response.data.settings,
        });
      }
    } catch (err) {
      console.error("Fetch Settings Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load shop settings."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // INITIAL LOAD
  // ==========================================

  useEffect(() => {
    const initializeSettings = async () => {
      try {
        const id = await getShopId();
        await fetchSettings(id);
      } catch (err) {
        console.error("Settings Initialization Error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load shop information."
        );

        setLoading(false);
      }
    };

    initializeSettings();
  }, []);

  // ==========================================
  // UPDATE FIELD
  // ==========================================

  const updateField = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSaved(false);
    setError("");
  };

  // ==========================================
  // SAVE SETTINGS
  // ==========================================

  const saveSettings = async (e) => {
    e.preventDefault();

    if (!shopId) {
      setError("Shop ID not found. Please login again.");
      return;
    }

    try {
      setSubmitting(true);
      setSaved(false);
      setError("");

      const response = await axiosInstance.put(
        `/shop/${shopId}/settings`,
        settings
      );

      if (response.data.success) {
        setSettings({
          ...defaultSettings,
          ...response.data.settings,
        });

        setSaved(true);

        console.log("Updated Shop Settings:", response.data.settings);
      }
    } catch (err) {
      console.error("Save Settings Error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to save settings. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ==========================================
  // INPUT STYLING
  // ==========================================

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const renderInput = (label, field, type = "text") => (
    <div>
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={settings[field] ?? ""}
        onChange={(e) => updateField(field, e.target.value)}
        className={inputClass}
      />
    </div>
  );

  // ==========================================
  // TOGGLE COMPONENT
  // ==========================================

  const Toggle = ({ label, description, field }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-800">
          {label}
        </p>

        <p className="mt-1 text-xs text-gray-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={settings[field]}
        onClick={() =>
          updateField(field, !settings[field])
        }
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          settings[field] ? "bg-green-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            settings[field] ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-green-700" size={35} />

          <p className="text-sm text-gray-500">
            Loading shop settings...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Settings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your shop, account and order preferences.
          </p>
        </div>

        <button
          type="button"
          onClick={saveSettings}
          disabled={submitting}
          className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <Save size={17} />
          )}

          {submitting ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* SUCCESS MESSAGE */}

      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          <CheckCircle2 size={18} />
          Settings updated successfully!
        </div>
      )}

      {/* ERROR MESSAGE */}

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">

        {/* SIDEBAR */}

        <aside className="h-fit rounded-xl border border-gray-200 bg-white p-3">
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveTab(section.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                    activeTab === section.id
                      ? "bg-green-50 text-green-800"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={18} />
                  {section.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* SETTINGS FORM */}

        <form
          onSubmit={saveSettings}
          className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6 lg:col-span-3"
        >

          {/* SHOP PROFILE */}

          {activeTab === "shop" && (
            <section>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Shop Profile
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Update your public shop information.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {renderInput("Shop Name", "shopName")}
                {renderInput("Owner Name", "ownerName")}
                {renderInput("Shop Email", "email", "email")}
                {renderInput("Phone Number", "phone", "tel")}
                {renderInput("Address", "address")}
                {renderInput("City", "city")}
              </div>

              <div className="mt-5">
                <label className="text-sm font-medium text-gray-700">
                  Shop Description
                </label>

                <textarea
                  rows={4}
                  value={settings.description}
                  onChange={(e) =>
                    updateField("description", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </section>
          )}

          {/* ACCOUNT */}

          {activeTab === "account" && (
            <section>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Account Settings
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Manage the contact details associated with your account.
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-4">
                <div className="flex items-center gap-2 text-green-800">
                  <ShieldCheck size={20} />
                  <span className="font-semibold">
                    Account Security
                  </span>
                </div>

                <p className="mt-2 text-sm text-green-700">
                  Password changes and account verification should be handled
                  securely through your backend authentication system.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {renderInput("Account Email", "email", "email")}
                {renderInput("Contact Number", "phone", "tel")}
              </div>
            </section>
          )}

          {/* ORDER PREFERENCES */}

          {activeTab === "orders" && (
            <section>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Order Preferences
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Control how your shop receives and processes orders.
                </p>
              </div>

              <Toggle
                label="Accept New Orders"
                description="Allow customers to place new orders."
                field="acceptingOrders"
              />

              <Toggle
                label="Cash on Delivery"
                description="Allow customers to pay after delivery."
                field="codEnabled"
              />

              <Toggle
                label="Online Payments"
                description="Accept online payments through the platform."
                field="onlinePaymentEnabled"
              />

              <Toggle
                label="Auto Accept Orders"
                description="Automatically accept incoming orders."
                field="autoAcceptOrders"
              />
            </section>
          )}

          {/* OPERATING HOURS */}

          {activeTab === "hours" && (
            <section>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Operating Hours
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Set the hours during which your shop operates.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {renderInput("Opening Time", "openingTime", "time")}
                {renderInput("Closing Time", "closingTime", "time")}
              </div>

              <div className="mt-5 rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
                Make sure your operating hours match your actual kitchen
                availability.
              </div>
            </section>
          )}

          {/* NOTIFICATIONS */}

          {activeTab === "notifications" && (
            <section>
              <div className="mb-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Notification Preferences
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Choose which updates you want to receive.
                </p>
              </div>

              <Toggle
                label="Email Notifications"
                description="Receive important updates through email."
                field="emailNotifications"
              />

              <Toggle
                label="New Order Notifications"
                description="Get notified when a customer places an order."
                field="orderNotifications"
              />

              <Toggle
                label="Customer Review Notifications"
                description="Get notified when customers leave reviews."
                field="reviewNotifications"
              />
            </section>
          )}

          {/* SAVE BUTTON */}

          <div className="mt-8 flex justify-end border-t border-gray-100 pt-5">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}

              {submitting ? "Saving..." : "Save Settings"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}