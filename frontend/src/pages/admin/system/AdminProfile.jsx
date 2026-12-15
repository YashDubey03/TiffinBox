
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  Lock,
  KeyRound,
  Camera,
  Save,
  Pencil,
  Eye,
  EyeOff,
  Monitor,
  Smartphone,
  MapPin,
  CalendarDays,
  Clock,
  CheckCircle,
  AlertTriangle,
  LogOut,
  Activity,
  X,
  BadgeCheck,
  Shield,
} from "lucide-react";

const defaultProfile = {
  name: "Super Admin",
  email: "admin@tiffinbox.com",
  phone: "+91 9876543210",
  role: "Super Administrator",
  department: "Platform Management",
  location: "Bhopal, Madhya Pradesh",
  joined: "01 August 2026",
  avatar: "",
};

const initialSessions = [
  {
    id: "SES001",
    device: "Windows Desktop",
    browser: "Chrome 158",
    location: "Bhopal, India",
    lastActive: "Current session",
    current: true,
    icon: Monitor,
  },
  {
    id: "SES002",
    device: "Android Mobile",
    browser: "Chrome Mobile",
    location: "Bhopal, India",
    lastActive: "Yesterday",
    current: false,
    icon: Smartphone,
  },
  {
    id: "SES003",
    device: "Windows Laptop",
    browser: "Microsoft Edge",
    location: "Indore, India",
    lastActive: "3 days ago",
    current: false,
    icon: Monitor,
  },
];

const initialActivities = [
  {
    id: 1,
    action: "Admin login successful",
    details: "Signed in to the TiffinBox admin panel.",
    date: "15 Dec 2026",
    time: "09:30 AM",
    status: "Success",
  },
  {
    id: 2,
    action: "Platform settings updated",
    details: "Updated platform configuration preferences.",
    date: "14 Dec 2026",
    time: "04:15 PM",
    status: "Success",
  },
  {
    id: 3,
    action: "Password verification",
    details: "Account security verification completed.",
    date: "13 Dec 2026",
    time: "11:20 AM",
    status: "Success",
  },
  {
    id: 4,
    action: "Admin login attempt",
    details: "A demonstration failed login attempt.",
    date: "12 Dec 2026",
    time: "08:45 PM",
    status: "Failed",
  },
];

const tabs = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "sessions", label: "Active Sessions", icon: Monitor },
  { id: "activity", label: "Login Activity", icon: Activity },
];

function SectionCard({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 border-b border-gray-100 pb-4">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
      {children}
    </section>
  );
}

function ProfileField({ label, value, onChange, disabled = false, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={onChange}
        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
          disabled
            ? "cursor-not-allowed border-gray-100 bg-gray-50 text-gray-500"
            : "border-gray-200 bg-white focus:border-green-600 focus:ring-2 focus:ring-green-100"
        }`}
      />
    </div>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <p className="text-sm font-semibold text-gray-800">{label}</p>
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

export default function AdminProfile() {
  const [profile, setProfile] = useState(defaultProfile);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  const [security, setSecurity] = useState({
    twoFactor: true,
    emailAlerts: true,
    loginAlerts: true,
    passwordExpiry: false,
  });

  const [sessions, setSessions] = useState(initialSessions);
  const [activities] = useState(initialActivities);

  const [passwordForm, setPasswordForm] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    newPassword: false,
    confirm: false,
  });

  const [toast, setToast] = useState("");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(null);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("tiffinbox-admin-profile");
      const savedSecurity = localStorage.getItem("tiffinbox-admin-security");
      const savedSessions = localStorage.getItem("tiffinbox-admin-sessions");

      if (savedProfile) {
        setProfile({ ...defaultProfile, ...JSON.parse(savedProfile) });
      }

      if (savedSecurity) {
        setSecurity((prev) => ({ ...prev, ...JSON.parse(savedSecurity) }));
      }

      if (savedSessions) {
        setSessions(JSON.parse(savedSessions));
      }
    } catch {
      setToast("Could not load saved account preferences.");
    }
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const updateProfile = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const saveProfile = () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      setToast("Name and email are required.");
      return;
    }

    try {
      localStorage.setItem("tiffinbox-admin-profile", JSON.stringify(profile));
      setEditing(false);
      setToast("Profile updated successfully.");
    } catch {
      setToast("Unable to save profile.");
    }
  };

  const updateSecurity = (key, value) => {
    setSecurity((prev) => {
      const updated = { ...prev, [key]: value };

      try {
        localStorage.setItem("tiffinbox-admin-security", JSON.stringify(updated));
      } catch {
        // The current page state still updates.
      }

      return updated;
    });

    setToast("Security preference updated.");
  };

  const changePassword = (e) => {
    e.preventDefault();

    if (!passwordForm.current || !passwordForm.newPassword || !passwordForm.confirm) {
      setToast("Please complete all password fields.");
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      setToast("New password must contain at least 8 characters.");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirm) {
      setToast("New passwords do not match.");
      return;
    }

    setPasswordForm({ current: "", newPassword: "", confirm: "" });
    setShowPasswordModal(false);
    setToast(
      "Demo only: password was not changed. Connect backend authentication to enable this feature."
    );
  };

  const saveSessions = (updated) => {
    setSessions(updated);

    try {
      localStorage.setItem("tiffinbox-admin-sessions", JSON.stringify(updated));
    } catch {
      setToast("Unable to save session preferences.");
    }
  };

  const logoutSession = (id) => {
    const updated = sessions.filter((session) => session.id !== id);
    saveSessions(updated);
    setShowLogoutConfirm(null);
    setToast("Demo session removed from this list.");
  };

  const logoutOtherSessions = () => {
    const updated = sessions.filter((session) => session.current);
    saveSessions(updated);
    setShowLogoutConfirm("all-done");
    setToast("Other demo sessions removed from this list.");
  };

  const handleAvatar = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setToast("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setToast("Image must be smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateProfile("avatar", reader.result);
      setToast("Profile photo selected. Save your profile to keep it.");
    };

    reader.readAsDataURL(file);
  };

  const renderProfile = () => (
    <div className="space-y-6">
      <SectionCard
        title="Personal Information"
        description="View and update your administrator profile."
      >
        <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative h-24 w-24 shrink-0">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt="Admin profile"
                className="h-24 w-24 rounded-full border-4 border-green-50 object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-3xl font-bold text-green-800">
                {profile.name.charAt(0).toUpperCase() || "A"}
              </div>
            )}

            {editing && (
              <label className="absolute bottom-0 right-0 cursor-pointer rounded-full border-2 border-white bg-green-700 p-2 text-white hover:bg-green-800">
                <Camera size={16} />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatar}
                />
              </label>
            )}
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900">{profile.name}</h3>
            <p className="mt-1 text-sm text-gray-500">{profile.role}</p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              <BadgeCheck size={14} />
              Administrator
            </span>
          </div>

          <div className="sm:ml-auto">
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Pencil size={16} />
                Edit Profile
              </button>
            ) : (
              <button
                onClick={() => {
                  setProfile(defaultProfile);
                  setEditing(false);
                }}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <ProfileField
            label="Full Name"
            value={profile.name}
            disabled={!editing}
            onChange={(e) => updateProfile("name", e.target.value)}
          />
          <ProfileField
            label="Email Address"
            type="email"
            value={profile.email}
            disabled={!editing}
            onChange={(e) => updateProfile("email", e.target.value)}
          />
          <ProfileField
            label="Phone Number"
            value={profile.phone}
            disabled={!editing}
            onChange={(e) => updateProfile("phone", e.target.value)}
          />
          <ProfileField
            label="Department"
            value={profile.department}
            disabled={!editing}
            onChange={(e) => updateProfile("department", e.target.value)}
          />
          <ProfileField
            label="Role"
            value={profile.role}
            disabled
          />
          <ProfileField
            label="Location"
            value={profile.location}
            disabled={!editing}
            onChange={(e) => updateProfile("location", e.target.value)}
          />
        </div>

        {editing && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={saveProfile}
              className="flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
            >
              <Save size={17} />
              Save Profile
            </button>
          </div>
        )}
      </SectionCard>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <CalendarDays size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Admin Since</p>
              <p className="mt-1 font-bold text-gray-900">{profile.joined}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <ShieldCheck size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">Account Type</p>
              <p className="mt-1 font-bold text-gray-900">Super Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <SectionCard
        title="Password & Authentication"
        description="Manage your administrator account authentication preferences."
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <KeyRound size={22} />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Account Password</p>
              <p className="mt-1 text-xs text-gray-500">
                Last changed: Not available in demo
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowPasswordModal(true)}
            className="rounded-xl bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
          >
            Change Password
          </button>
        </div>
      </SectionCard>

      <SectionCard
        title="Security Preferences"
        description="Choose additional security preferences for your admin account."
      >
        <Toggle
          label="Two-factor authentication"
          description="Enable an additional verification step during login."
          checked={security.twoFactor}
          onChange={(value) => updateSecurity("twoFactor", value)}
        />
        <Toggle
          label="Login alerts"
          description="Receive alerts for new or unusual login activity."
          checked={security.loginAlerts}
          onChange={(value) => updateSecurity("loginAlerts", value)}
        />
        <Toggle
          label="Email security notifications"
          description="Receive account security notifications by email."
          checked={security.emailAlerts}
          onChange={(value) => updateSecurity("emailAlerts", value)}
        />
        <Toggle
          label="Password expiry reminders"
          description="Enable reminders to periodically review your password."
          checked={security.passwordExpiry}
          onChange={(value) => updateSecurity("passwordExpiry", value)}
        />
      </SectionCard>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={21} />
          <div>
            <h3 className="font-bold text-amber-900">Security implementation notice</h3>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              Security switches are saved as frontend preferences. Real
              password changes, two-factor authentication, login alerts, and
              account protection must be enforced by your backend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSessions = () => (
    <SectionCard
      title="Active Sessions"
      description="Review the devices listed as signed in to your admin account."
    >
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Monitor size={18} className="text-green-700" />
          {sessions.length} demo sessions listed
        </div>

        <button
          onClick={logoutOtherSessions}
          disabled={!sessions.some((session) => !session.current)}
          className="rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Sign Out Other Sessions
        </button>
      </div>

      <div className="space-y-3">
        {sessions.map((session) => {
          const Icon = session.icon === "Smartphone" ? Smartphone : Monitor;

          return (
            <div
              key={session.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-gray-100 p-3 text-gray-700">
                  <Icon size={22} />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-gray-900">{session.device}</p>
                    {session.current && (
                      <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                        Current Session
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{session.browser}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                    <MapPin size={13} />
                    {session.location}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                    <Clock size={13} />
                    {session.lastActive}
                  </p>
                </div>
              </div>

              {!session.current && (
                <button
                  onClick={() => setShowLogoutConfirm(session.id)}
                  className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut size={15} />
                  Sign Out
                </button>
              )}
            </div>
          );
        })}

        {sessions.length === 0 && (
          <p className="py-10 text-center text-sm text-gray-500">
            No demo sessions are listed.
          </p>
        )}
      </div>
    </SectionCard>
  );

  const renderActivity = () => (
    <SectionCard
      title="Login & Security Activity"
      description="Review recent demonstration account activity."
    >
      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex flex-col gap-3 border-b border-gray-100 pb-4 last:border-0 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <div
                className={`rounded-xl p-3 ${
                  activity.status === "Success"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {activity.status === "Success" ? (
                  <CheckCircle size={20} />
                ) : (
                  <AlertTriangle size={20} />
                )}
              </div>

              <div>
                <p className="font-semibold text-gray-900">{activity.action}</p>
                <p className="mt-1 text-sm text-gray-500">{activity.details}</p>
                <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                  <CalendarDays size={13} />
                  {activity.date}
                  <span className="mx-1">·</span>
                  <Clock size={13} />
                  {activity.time}
                </p>
              </div>
            </div>

            <span
              className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                activity.status === "Success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {activity.status}
            </span>
          </div>
        ))}
      </div>
    </SectionCard>
  );

  const renderTab = () => {
    switch (activeTab) {
      case "profile":
        return renderProfile();
      case "security":
        return renderSecurity();
      case "sessions":
        return renderSessions();
      case "activity":
        return renderActivity();
      default:
        return renderProfile();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Admin</span>
            <span>/</span>
            <span className="text-green-700">Profile & Security</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            Admin Profile & Security
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your administrator identity, account security and sessions.
          </p>
        </div>

        {/* Profile Summary */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="h-24 bg-gradient-to-r from-green-700 to-emerald-500" />
          <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:px-7">
            <div className="-mt-12 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-green-100 text-3xl font-bold text-green-800 shadow-sm">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Admin"
                  className="h-full w-full object-cover"
                />
              ) : (
                profile.name.charAt(0).toUpperCase() || "A"
              )}
            </div>

            <div className="pb-1">
              <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
              <p className="mt-1 text-sm text-gray-500">{profile.email}</p>
            </div>

            <div className="sm:ml-auto sm:pb-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
                <Shield size={15} />
                Super Admin Account
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-green-700 text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {renderTab()}

        <p className="pb-3 text-center text-xs text-gray-400">
          TiffinBox Admin Panel · Account preferences demonstration
        </p>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Change Password
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Update your account password.
                </p>
              </div>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={changePassword} className="space-y-4">
              {[
                { key: "current", label: "Current Password" },
                { key: "newPassword", label: "New Password" },
                { key: "confirm", label: "Confirm New Password" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {field.label}
                  </label>
                  <div className="relative">
                    <input
                      required
                      minLength={field.key === "current" ? undefined : 8}
                      type={showPasswords[field.key] ? "text" : "password"}
                      value={passwordForm[field.key]}
                      onChange={(e) =>
                        setPasswordForm((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 text-sm outline-none focus:border-green-600"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPasswords((prev) => ({
                          ...prev,
                          [field.key]: !prev[field.key],
                        }))
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showPasswords[field.key] ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                Demo only: this form validates the entries but does not change
                a real account password.
              </p>

              <button
                type="submit"
                className="w-full rounded-xl bg-green-700 py-3 text-sm font-semibold text-white hover:bg-green-800"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Session Confirmation */}
      {showLogoutConfirm && showLogoutConfirm !== "all-done" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <LogOut size={23} />
            </div>
            <h2 className="mt-4 text-center text-lg font-bold text-gray-900">
              Sign out this session?
            </h2>
            <p className="mt-2 text-center text-sm text-gray-500">
              This removes the selected demo session from the list. It does not
              revoke a real device session.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(null)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={() => logoutSession(showLogoutConfirm)}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] max-w-sm rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
