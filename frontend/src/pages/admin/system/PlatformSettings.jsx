
import { useEffect, useState } from "react";
import {
  Settings,
  Store,
  ShoppingBag,
  CreditCard,
  Percent,
  Bell,
  ShieldCheck,
  Wrench,
  Save,
  RotateCcw,
  Globe,
  Mail,
  Phone,
  MapPin,
  Clock,
  IndianRupee,
  Lock,
  AlertTriangle,
  CheckCircle,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

const defaultSettings = {
  platform: {
    name: "TiffinBox",
    email: "support@tiffinbox.com",
    phone: "+91 9876543210",
    address: "Bhopal, Madhya Pradesh, India",
    currency: "INR",
    timezone: "Asia/Kolkata",
    language: "English",
  },
  orders: {
    minimumOrder: "100",
    maximumOrder: "10000",
    autoConfirm: false,
    allowCancellation: true,
    cancellationHours: "2",
    codEnabled: true,
    onlinePaymentEnabled: true,
  },
  payments: {
    paymentGateway: "Razorpay",
    taxPercentage: "5",
    refundEnabled: true,
    minimumPayout: "500",
    payoutCycle: "Weekly",
  },
  commission: {
    defaultRate: "10",
    minimumRate: "5",
    maximumRate: "20",
    applyToNewKitchens: true,
  },
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    orderAlerts: true,
    paymentAlerts: true,
    newKitchenAlerts: true,
    marketingNotifications: false,
  },
  security: {
    twoFactor: true,
    sessionTimeout: "30",
    loginAttempts: "5",
    strongPassword: true,
    adminApproval: true,
  },
  maintenance: {
    enabled: false,
    message: "We are currently improving TiffinBox. Please check back soon!",
    allowAdminAccess: true,
  },
};

const sections = [
  { id: "general", label: "General", icon: Store },
  { id: "orders", label: "Order Settings", icon: ShoppingBag },
  { id: "payments", label: "Payments & Tax", icon: CreditCard },
  { id: "commission", label: "Commission", icon: Percent },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
];

function Field({ label, value, onChange, type = "text", ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        {...props}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <p className="text-sm font-semibold text-gray-800">{label}</p>
        {description && (
          <p className="mt-1 text-xs leading-5 text-gray-500">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`shrink-0 transition ${
          checked ? "text-green-700" : "text-gray-300"
        }`}
      >
        {checked ? (
          <ToggleRight size={34} />
        ) : (
          <ToggleLeft size={34} />
        )}
      </button>
    </div>
  );
}

function SectionCard({ title, description, children }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 border-b border-gray-100 pb-4">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default function PlatformSettings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [activeSection, setActiveSection] = useState("general");
  const [toast, setToast] = useState("");
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tiffinbox-admin-settings");

      if (saved) {
        const parsed = JSON.parse(saved);

        setSettings({
          ...defaultSettings,
          ...parsed,
          platform: { ...defaultSettings.platform, ...parsed.platform },
          orders: { ...defaultSettings.orders, ...parsed.orders },
          payments: { ...defaultSettings.payments, ...parsed.payments },
          commission: { ...defaultSettings.commission, ...parsed.commission },
          notifications: {
            ...defaultSettings.notifications,
            ...parsed.notifications,
          },
          security: { ...defaultSettings.security, ...parsed.security },
          maintenance: {
            ...defaultSettings.maintenance,
            ...parsed.maintenance,
          },
        });
      }
    } catch {
      setToast("Could not load saved settings.");
    }
  }, []);

  const updateSetting = (section, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const saveSettings = () => {
    try {
      localStorage.setItem(
        "tiffinbox-admin-settings",
        JSON.stringify(settings)
      );
      setToast("Platform settings saved successfully.");
    } catch {
      setToast("Unable to save settings in this browser.");
    }
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem("tiffinbox-admin-settings");
    setShowResetConfirm(false);
    setToast("Settings restored to default values.");
  };

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const renderGeneral = () => (
    <SectionCard
      title="General Platform Information"
      description="Manage your platform's identity and contact information."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Platform Name"
          value={settings.platform.name}
          onChange={(e) => updateSetting("platform", "name", e.target.value)}
        />
        <Field
          label="Support Email"
          type="email"
          value={settings.platform.email}
          onChange={(e) => updateSetting("platform", "email", e.target.value)}
        />
        <Field
          label="Contact Number"
          type="tel"
          value={settings.platform.phone}
          onChange={(e) => updateSetting("platform", "phone", e.target.value)}
        />
        <Field
          label="Business Address"
          value={settings.platform.address}
          onChange={(e) => updateSetting("platform", "address", e.target.value)}
        />
        <SelectField
          label="Currency"
          value={settings.platform.currency}
          onChange={(e) => updateSetting("platform", "currency", e.target.value)}
          options={[
            { value: "INR", label: "INR - Indian Rupee (₹)" },
            { value: "USD", label: "USD - US Dollar ($)" },
            { value: "EUR", label: "EUR - Euro (€)" },
          ]}
        />
        <SelectField
          label="Timezone"
          value={settings.platform.timezone}
          onChange={(e) => updateSetting("platform", "timezone", e.target.value)}
          options={[
            { value: "Asia/Kolkata", label: "India Standard Time" },
            { value: "UTC", label: "UTC" },
            { value: "Asia/Dubai", label: "Dubai Time" },
          ]}
        />
        <SelectField
          label="Default Language"
          value={settings.platform.language}
          onChange={(e) => updateSetting("platform", "language", e.target.value)}
          options={[
            { value: "English", label: "English" },
            { value: "Hindi", label: "Hindi" },
          ]}
        />
      </div>
    </SectionCard>
  );

  const renderOrders = () => (
    <SectionCard
      title="Order Configuration"
      description="Configure order limits and order processing behavior."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Minimum Order Amount (₹)"
          type="number"
          min="0"
          value={settings.orders.minimumOrder}
          onChange={(e) => updateSetting("orders", "minimumOrder", e.target.value)}
        />
        <Field
          label="Maximum Order Amount (₹)"
          type="number"
          min="0"
          value={settings.orders.maximumOrder}
          onChange={(e) => updateSetting("orders", "maximumOrder", e.target.value)}
        />
        <Field
          label="Cancellation Window (Hours)"
          type="number"
          min="0"
          value={settings.orders.cancellationHours}
          onChange={(e) =>
            updateSetting("orders", "cancellationHours", e.target.value)
          }
        />
      </div>

      <div className="mt-6 divide-y divide-gray-100">
        <Toggle
          label="Auto-confirm orders"
          description="Automatically confirm eligible incoming orders."
          checked={settings.orders.autoConfirm}
          onChange={(value) => updateSetting("orders", "autoConfirm", value)}
        />
        <Toggle
          label="Allow order cancellation"
          description="Allow customers to cancel orders within the configured window."
          checked={settings.orders.allowCancellation}
          onChange={(value) =>
            updateSetting("orders", "allowCancellation", value)
          }
        />
        <Toggle
          label="Cash on Delivery"
          description="Allow customers to pay cash on delivery."
          checked={settings.orders.codEnabled}
          onChange={(value) => updateSetting("orders", "codEnabled", value)}
        />
        <Toggle
          label="Online payments"
          description="Allow customers to pay using online payment methods."
          checked={settings.orders.onlinePaymentEnabled}
          onChange={(value) =>
            updateSetting("orders", "onlinePaymentEnabled", value)
          }
        />
      </div>
    </SectionCard>
  );

  const renderPayments = () => (
    <SectionCard
      title="Payments & Tax Configuration"
      description="Manage payment preferences and tax settings."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField
          label="Payment Gateway"
          value={settings.payments.paymentGateway}
          onChange={(e) =>
            updateSetting("payments", "paymentGateway", e.target.value)
          }
          options={[
            { value: "Razorpay", label: "Razorpay" },
            { value: "Cashfree", label: "Cashfree" },
            { value: "Stripe", label: "Stripe" },
            { value: "Manual", label: "Manual / Demo" },
          ]}
        />
        <Field
          label="Tax Percentage (%)"
          type="number"
          min="0"
          max="100"
          value={settings.payments.taxPercentage}
          onChange={(e) =>
            updateSetting("payments", "taxPercentage", e.target.value)
          }
        />
        <Field
          label="Minimum Kitchen Payout (₹)"
          type="number"
          min="0"
          value={settings.payments.minimumPayout}
          onChange={(e) =>
            updateSetting("payments", "minimumPayout", e.target.value)
          }
        />
        <SelectField
          label="Kitchen Payout Cycle"
          value={settings.payments.payoutCycle}
          onChange={(e) =>
            updateSetting("payments", "payoutCycle", e.target.value)
          }
          options={[
            { value: "Daily", label: "Daily" },
            { value: "Weekly", label: "Weekly" },
            { value: "Monthly", label: "Monthly" },
          ]}
        />
      </div>

      <div className="mt-6">
        <Toggle
          label="Enable refunds"
          description="Allow eligible transactions to be refunded."
          checked={settings.payments.refundEnabled}
          onChange={(value) => updateSetting("payments", "refundEnabled", value)}
        />
      </div>

      <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        <p className="font-semibold">Payment gateway integration</p>
        <p className="mt-1 text-xs leading-5">
          Selecting a gateway here only saves your preference. Actual payments
          require verified gateway credentials and backend integration.
        </p>
      </div>
    </SectionCard>
  );

  const renderCommission = () => (
    <SectionCard
      title="Platform Commission Settings"
      description="Set default commission rules for cloud kitchens."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Default Commission (%)"
          type="number"
          min="0"
          max="100"
          value={settings.commission.defaultRate}
          onChange={(e) =>
            updateSetting("commission", "defaultRate", e.target.value)
          }
        />
        <Field
          label="Minimum Commission (%)"
          type="number"
          min="0"
          max="100"
          value={settings.commission.minimumRate}
          onChange={(e) =>
            updateSetting("commission", "minimumRate", e.target.value)
          }
        />
        <Field
          label="Maximum Commission (%)"
          type="number"
          min="0"
          max="100"
          value={settings.commission.maximumRate}
          onChange={(e) =>
            updateSetting("commission", "maximumRate", e.target.value)
          }
        />
      </div>

      <div className="mt-6">
        <Toggle
          label="Apply default rate to new kitchens"
          description="Use this commission rate as the default when a new kitchen is approved."
          checked={settings.commission.applyToNewKitchens}
          onChange={(value) =>
            updateSetting("commission", "applyToNewKitchens", value)
          }
        />
      </div>

      <div className="mt-5 rounded-xl bg-green-50 p-4">
        <p className="text-sm font-semibold text-green-800">
          Current default commission
        </p>
        <p className="mt-1 text-2xl font-bold text-green-900">
          {settings.commission.defaultRate}%
        </p>
        <p className="mt-1 text-xs text-green-700">
          This is a configuration preview, not an actual deduction.
        </p>
      </div>
    </SectionCard>
  );

  const renderNotifications = () => (
    <SectionCard
      title="Notification Preferences"
      description="Choose which platform events should trigger notifications."
    >
      <Toggle
        label="Email notifications"
        description="Enable email communication for configured events."
        checked={settings.notifications.emailNotifications}
        onChange={(value) =>
          updateSetting("notifications", "emailNotifications", value)
        }
      />
      <Toggle
        label="Push notifications"
        description="Enable browser or app push notification preferences."
        checked={settings.notifications.pushNotifications}
        onChange={(value) =>
          updateSetting("notifications", "pushNotifications", value)
        }
      />
      <Toggle
        label="Order alerts"
        description="Notify administrators about important order events."
        checked={settings.notifications.orderAlerts}
        onChange={(value) =>
          updateSetting("notifications", "orderAlerts", value)
        }
      />
      <Toggle
        label="Payment alerts"
        description="Notify administrators about payment and refund events."
        checked={settings.notifications.paymentAlerts}
        onChange={(value) =>
          updateSetting("notifications", "paymentAlerts", value)
        }
      />
      <Toggle
        label="New kitchen alerts"
        description="Notify administrators when a kitchen registers."
        checked={settings.notifications.newKitchenAlerts}
        onChange={(value) =>
          updateSetting("notifications", "newKitchenAlerts", value)
        }
      />
      <Toggle
        label="Marketing notifications"
        description="Allow promotional communication preferences."
        checked={settings.notifications.marketingNotifications}
        onChange={(value) =>
          updateSetting("notifications", "marketingNotifications", value)
        }
      />
    </SectionCard>
  );

  const renderSecurity = () => (
    <SectionCard
      title="Security & Access"
      description="Configure basic account security preferences."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          label="Session Timeout (Minutes)"
          type="number"
          min="1"
          value={settings.security.sessionTimeout}
          onChange={(e) =>
            updateSetting("security", "sessionTimeout", e.target.value)
          }
        />
        <Field
          label="Maximum Login Attempts"
          type="number"
          min="1"
          value={settings.security.loginAttempts}
          onChange={(e) =>
            updateSetting("security", "loginAttempts", e.target.value)
          }
        />
      </div>

      <div className="mt-6">
        <Toggle
          label="Two-factor authentication"
          description="Require an additional verification step for admin accounts."
          checked={settings.security.twoFactor}
          onChange={(value) => updateSetting("security", "twoFactor", value)}
        />
        <Toggle
          label="Strong password policy"
          description="Require stronger passwords for administrator accounts."
          checked={settings.security.strongPassword}
          onChange={(value) =>
            updateSetting("security", "strongPassword", value)
          }
        />
        <Toggle
          label="Admin approval for sensitive actions"
          description="Require approval for selected sensitive platform operations."
          checked={settings.security.adminApproval}
          onChange={(value) =>
            updateSetting("security", "adminApproval", value)
          }
        />
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-blue-800">
        <Lock size={19} className="mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold">Security configuration notice</p>
          <p className="mt-1 text-xs leading-5">
            These options currently save as preferences only. Enforcing login
            limits, sessions, and two-factor authentication requires backend
            authentication logic.
          </p>
        </div>
      </div>
    </SectionCard>
  );

  const renderMaintenance = () => (
    <SectionCard
      title="Maintenance Mode"
      description="Configure the maintenance message and platform availability preference."
    >
      <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={21} />
          <div>
            <p className="text-sm font-bold text-amber-900">
              Maintenance mode configuration
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-800">
              Enabling this setting here only stores a preference. It does not
              take the live platform offline.
            </p>
          </div>
        </div>
      </div>

      <Toggle
        label="Enable maintenance mode"
        description="Mark the platform as undergoing maintenance."
        checked={settings.maintenance.enabled}
        onChange={(value) =>
          updateSetting("maintenance", "enabled", value)
        }
      />

      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          Maintenance Message
        </label>
        <textarea
          rows={4}
          maxLength={300}
          value={settings.maintenance.message}
          onChange={(e) =>
            updateSetting("maintenance", "message", e.target.value)
          }
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600"
        />
        <p className="mt-1 text-right text-xs text-gray-400">
          {settings.maintenance.message.length}/300 characters
        </p>
      </div>

      <div className="mt-5">
        <Toggle
          label="Allow administrator access"
          description="Keep admin access enabled during a maintenance period."
          checked={settings.maintenance.allowAdminAccess}
          onChange={(value) =>
            updateSetting("maintenance", "allowAdminAccess", value)
          }
        />
      </div>

      {settings.maintenance.enabled && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-bold text-red-800">
            Maintenance mode preference is enabled
          </p>
          <p className="mt-1 text-xs text-red-700">
            Remember to save your settings. The live platform is not affected
            by this frontend-only switch.
          </p>
        </div>
      )}
    </SectionCard>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "general":
        return renderGeneral();
      case "orders":
        return renderOrders();
      case "payments":
        return renderPayments();
      case "commission":
        return renderCommission();
      case "notifications":
        return renderNotifications();
      case "security":
        return renderSecurity();
      case "maintenance":
        return renderMaintenance();
      default:
        return renderGeneral();
    }
  };

  const activeItem = sections.find((item) => item.id === activeSection);
  const ActiveIcon = activeItem?.icon || Settings;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Admin</span>
              <span>/</span>
              <span className="text-green-700">Platform Settings</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Platform Settings
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your TiffinBox platform configuration from one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
            >
              <RotateCcw size={17} />
              Reset Defaults
            </button>
            <button
              onClick={saveSettings}
              className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </div>

        {/* Save reminder */}
        <div className="flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4">
          <CheckCircle size={20} className="shrink-0 text-green-700" />
          <p className="text-sm text-green-800">
            Changes are saved in this browser only when you click Save Changes.
          </p>
        </div>

        {/* Settings Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
            <div className="px-3 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Settings Menu
              </p>
            </div>

            <div className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                      active
                        ? "bg-green-50 text-green-800"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="whitespace-nowrap">{section.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Settings */}
          <main className="min-w-0 space-y-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <ActiveIcon size={22} />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">
                  {activeItem?.label}
                </h2>
                <p className="text-xs text-gray-500">
                  Configure {activeItem?.label.toLowerCase()} preferences.
                </p>
              </div>
            </div>

            {renderSection()}

            <div className="flex justify-end">
              <button
                onClick={saveSettings}
                className="flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                <Save size={17} />
                Save Settings
              </button>
            </div>
          </main>
        </div>

        {/* Reset Confirmation */}
        {showResetConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={24} />
              </div>
              <h2 className="mt-4 text-center text-lg font-bold text-gray-900">
                Reset all settings?
              </h2>
              <p className="mt-2 text-center text-sm leading-6 text-gray-500">
                This will restore every platform setting to its default value
                and remove the saved browser preferences.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={resetSettings}
                  className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Reset Settings
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-[60] rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
4