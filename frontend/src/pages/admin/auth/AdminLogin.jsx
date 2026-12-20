
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Users,
  ShoppingBag,
  ChartNoAxesCombined,
  Utensils,
} from "lucide-react";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotPassword, setForgotPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // FRONTEND DEMO LOGIN ONLY
    // Replace with secure backend authentication later.

    const demoEmail = "admin@tiffinbox.com";
    const demoPassword = "Admin@123";



    if (email !== demoEmail || password !== demoPassword) {
      setError("Invalid admin email or password.");
      return;
    }

    setLoading(true);

    const adminData = {
      email,
      role: "superadmin",
      name: "Super Admin",
        password : password
    };

console.log("Admin login successful:", adminData);

    localStorage.setItem(
      "tiffinbox_admin",
      JSON.stringify(adminData)
    );

    if (rememberMe) {
      localStorage.setItem("tiffinbox_admin_remember", "true");
    } else {
      localStorage.removeItem("tiffinbox_admin_remember");
    }

    navigate("/admin/dashboard", { replace: true });
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      setError("Enter your admin email address first.");
      return;
    }

    setError("");
    setSuccessMessage(
      "Password recovery requires backend email integration. This is a frontend demo."
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F8F6]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE - BRANDING */}
        <div className="relative hidden overflow-hidden bg-[#153D2B] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">

          {/* Background Decorations */}
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[60px] border-white/5" />
          <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border-[70px] border-white/5" />

          {/* Logo */}
          <Link to="/" className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#153D2B]">
              <ShieldCheck size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-wide">
                TiffinBox
              </h1>
              <p className="text-[10px] font-semibold tracking-[3px] text-green-200">
                SUPER ADMIN
              </p>
            </div>
          </Link>

          {/* Main Content */}
          <div className="relative z-10 max-w-xl">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-green-100">
              <ShieldCheck size={17} />
              Secure Administration Portal
            </div>

            <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
              Manage your entire
              <span className="block text-[#A7E5B7]">
                food ecosystem.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-green-100/75">
              Take complete control of TiffinBox. Monitor customers,
              manage cloud kitchens, track orders and oversee your
              platform operations from one place.
            </p>

            {/* Dashboard Preview */}
            <div className="mt-12 rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-100/70">
                    Platform Overview
                  </p>
                  <h3 className="mt-1 text-xl font-bold">
                    Admin Dashboard
                  </h3>
                </div>

                <div className="rounded-xl bg-[#A7E5B7] p-3 text-[#153D2B]">
                  <ChartNoAxesCombined size={23} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">

                <div className="rounded-2xl bg-white/10 p-4">
                  <Users size={20} className="text-green-200" />
                  <p className="mt-3 text-2xl font-bold">Users</p>
                  <p className="mt-1 text-xs text-green-100/60">
                    Management
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-4">
                  <ChefHat size={20} className="text-green-200" />
                  <p className="mt-3 text-2xl font-bold">Kitchens</p>
                  <p className="mt-1 text-xs text-green-100/60">
                    Management
                  </p>
                </div>

                <div className="rounded-2xl bg-white/10 p-4">
                  <ShoppingBag size={20} className="text-green-200" />
                  <p className="mt-3 text-2xl font-bold">Orders</p>
                  <p className="mt-1 text-xs text-green-100/60">
                    Monitoring
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex items-center justify-between text-xs text-green-100/60">
            <p>© 2026 TiffinBox. All rights reserved.</p>
            <p className="flex items-center gap-2">
              <ShieldCheck size={15} />
              Admin Access Only
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <Link
              to="/"
              className="mb-12 flex items-center justify-center gap-3 lg:hidden"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#153D2B] text-white">
                <ShieldCheck size={27} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-[#153D2B]">
                  TiffinBox
                </h1>
                <p className="text-[10px] font-bold tracking-[3px] text-green-700">
                  SUPER ADMIN
                </p>
              </div>
            </Link>

            {/* Heading */}
            <div className="mb-9">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-[#153D2B]">
                <LockKeyhole size={27} />
              </div>

              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-700">
                Welcome Back
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-90 sm:text-4xl">
                Admin Login
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Sign in to access your TiffinBox administration
                dashboard.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {/* Success */}
            {successMessage && (
              <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                {successMessage}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Admin Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="admin@tiffinbox.com"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setForgotPassword(!forgotPassword);
                      setError("");
                      setSuccessMessage("");
                    }}
                    className="text-xs font-semibold text-green-700 hover:text-green-900"
                  >
                    Forgot Password?
                  </button>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-[#153D2B]"
                />

                <label
                  htmlFor="rememberMe"
                  className="cursor-pointer text-sm text-slate-600"
                >
                  Remember me
                </label>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                // disabled={loading}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#153D2B] py-4 text-sm font-bold text-white shadow-lg shadow-green-900/15 transition hover:bg-[#20563C] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Signing in..." : "Sign In to Dashboard"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-7 rounded-2xl border border-dashed border-green-300 bg-green-50/70 p-4">

              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#153D2B]">
                <CheckCircle2 size={17} />
                Frontend Demo Credentials
              </div>

              <div className="space-y-2 text-xs text-slate-600">
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  admin@tiffinbox.com
                </p>
                <p>
                  <span className="font-semibold">Password:</span>{" "}
                  Admin@123
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFormData({
                    email: "admin@tiffinbox.com",
                    password: "Admin@123",
                  });
                  setError("");
                  setSuccessMessage("");
                }}
                className="mt-3 text-xs font-bold text-green-800 hover:underline"
              >
                Fill demo credentials
              </button>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-xs leading-6 text-slate-400">
                <ShieldCheck size={14} className="mr-1 inline" />
                This portal is intended for authorized administrators only.
              </p>

              <p className="mt-5 text-xs text-slate-500">
                TiffinBox Super Admin Portal
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}