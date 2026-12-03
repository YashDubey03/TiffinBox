
import { useEffect, useState } from "react";
import {
  Store,
  User,
  Bell,
  ShoppingBag,
  Save,
  Clock,
  ShieldCheck,
} from "lucide-react";

const defaultSettings = {
  shopName: "Yash Tiffin Kitchen",
  ownerName: "Shop Owner",
  email: "owner@example.com",
  phone: "9876543210",
  address: "Vijay Nagar",
  city: "Indore",
  description: "Fresh and hygienic homemade meals.",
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
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("tiffinbox_shop_settings");
      if (stored) {
        setSettings({ ...defaultSettings, ...JSON.parse(stored) });
      }
    } catch {
      localStorage.removeItem("tiffinbox_shop_settings");
    }
  }, []);

  const updateField = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  };

  const saveSettings = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "tiffinbox_shop_settings",
      JSON.stringify(settings)
    );

    setSaved(true);
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const renderInput = (label, field, type = "text") => (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        value={settings[field]}
        onChange={(e) => updateField(field, e.target.value)}
        className={inputClass}
      />
    </div>
  );

  const Toggle = ({ label, description, field }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-800">{label}</p>
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={settings[field]}
        onClick={() => updateField(field, !settings[field])}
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

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your shop, account and order preferences.
          </p>
        </div>

        <button
          onClick={saveSettings}
          className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800"
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      {saved && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Settings saved successfully in this browser.
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <aside className="h-fit rounded-xl border border-gray-200 bg-white p-3">
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <button
                  key={section.id}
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

        <form
          onSubmit={saveSettings}
          className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6 lg:col-span-3"
        >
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
                  onChange={(e) => updateField("description", e.target.value)}
                  className={inputClass}
                />
              </div>
            </section>
          )}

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
                  <span className="font-semibold">Account Security</span>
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

          <div className="mt-8 flex justify-end border-t border-gray-100 pt-5">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800"
            >
              <Save size={17} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}