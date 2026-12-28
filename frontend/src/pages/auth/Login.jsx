
import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { Link, useNavigate } from "react-router-dom";

import {
  UserRound,
  Store,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  ChefHat,
  Utensils,
  ShieldCheck,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [rememberMe, setRememberMe] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // Select account type
  const selectRole = (role) => {
    setSelectedRole(role);
    setError("");
    setRememberMe(false);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Backend Login Integration

  // Backend Login Integration
  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    // Validation
    if (!selectedRole) {
      setError("Please select your account type.");
      return;
    }

    if (!form.email.trim() || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    let loginCompleted = false;

    try {
      setLoading(true);

      // STEP 1: Login API
      const response = await axiosInstance.post(
        "/auth/login",
        {
          role: selectedRole,
          email: form.email.trim().toLowerCase(),
          password: form.password,
          rememberMe,
        },
        {
          withCredentials: true,
        }
      );

      if (response.data?.success !== true) {
        setError(
          response.data?.message || "Login failed. Please try again."
        );
        return;
      }

      loginCompleted = true;

      // Store non-sensitive user information
      if (response.data.user) {
        localStorage.setItem(
          "tiffinbox_user",
          JSON.stringify(response.data.user)
        );
      }

      // STEP 2: Customer Login
      if (selectedRole === "customer") {
        navigate("/user/dashboard", { replace: true });
        return;
      }

      // STEP 3: Shop Owner - Check Application Status
      if (selectedRole === "shop") {
        const statusResponse = await axiosInstance.get(
          "/shop/application-status",
          {
            withCredentials: true,
          }
        );

        if (statusResponse.data?.success !== true) {
          throw new Error(
            statusResponse.data?.message ||
            "Unable to check your shop application."
          );
        }

        const applicationStatus = statusResponse.data.status;

        console.log("Shop Application Status:", applicationStatus);

        // Navigate according to application status
        switch (applicationStatus) {
          case "not_submitted":
            navigate("/shop/create", { replace: true });
            break;

          case "pending":
          case "rejected":
          case "changes_requested":
          case "suspended":
            navigate("/owner/application-status", {
              replace: true,
            });
            break;

          case "approved":
            navigate("/owner/dashboard", { replace: true });
            break;

          default:
            setError(
              "Unknown application status. Please contact support."
            );
        }

        return;
      }

    } catch (err) {
      console.error(
        "TiffinBox Login Error:",
        err.response?.data || err.message
      );

      if (loginCompleted) {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Login successful, but we could not check your application status. Please try again."
        );
      } else if (err.response) {
        setError(
          err.response.data?.message ||
          "Unable to login. Please check your credentials."
        );
      } else if (err.request) {
        setError(
          "Cannot connect to the server. Please check whether the backend is running."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">

        {/* Left Side */}
        <div className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-green-800 p-12 text-white lg:flex">

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/15 p-3">
                <ChefHat size={30} />
              </div>

              <span className="text-3xl font-bold">
                TiffinBox
              </span>
            </div>

            <div className="mt-28 max-w-lg">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-200">
                Homemade food. Happy living.
              </p>

              <h1 className="text-5xl font-bold leading-tight">
                Your daily meals, made simple.
              </h1>

              <p className="mt-6 text-lg leading-8 text-green-100">
                Discover trusted cloud kitchens, enjoy fresh homemade
                meals and manage your daily food subscriptions in one place.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-green-100">
            <ShieldCheck size={20} />
            Secure access for customers and kitchen partners
          </div>

          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full border-[50px] border-white/10" />

          <div className="absolute -right-20 top-24 h-64 w-64 rounded-full bg-green-700/50 blur-2xl" />
        </div>

        {/* Right Side */}
        <div className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-8 text-center lg:hidden">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-700 text-white">
                <ChefHat size={30} />
              </div>

              <h1 className="mt-3 text-2xl font-bold text-green-800">
                TiffinBox
              </h1>
            </div>

            {!selectedRole ? (
              <>
                {/* Account Selection */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">
                    Welcome Back!
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Select your account type to continue.
                  </p>
                </div>

                <div className="space-y-4">

                  {/* Customer Login */}
                  <button
                    type="button"
                    onClick={() => selectRole("customer")}
                    className="group flex w-full items-center gap-4 rounded-2xl border-2 border-gray-200 bg-white p-5 text-left transition hover:border-green-600 hover:bg-green-50"
                  >
                    <div className="rounded-xl bg-green-100 p-4 text-green-700">
                      <UserRound size={28} />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">
                        Customer Login
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Explore kitchens, order food and subscriptions.
                      </p>
                    </div>

                    <ArrowRight
                      size={20}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-green-700"
                    />
                  </button>

                  {/* Shop Owner Login */}
                  <button
                    type="button"
                    onClick={() => selectRole("shop")}
                    className="group flex w-full items-center gap-4 rounded-2xl border-2 border-gray-200 bg-white p-5 text-left transition hover:border-green-600 hover:bg-green-50"
                  >
                    <div className="rounded-xl bg-orange-100 p-4 text-orange-700">
                      <Store size={28} />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">
                        Cloud Kitchen Login
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Manage your kitchen, menu and customer orders.
                      </p>
                    </div>

                    <ArrowRight
                      size={20}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-green-700"
                    />
                  </button>

                  {/* Admin Login */}
                  <button
                    type="button"
                    onClick={() => navigate("/admin/login")}
                    className="group flex w-full items-center gap-4 rounded-2xl border-2 border-gray-200 bg-white p-5 text-left transition hover:border-green-600 hover:bg-green-50"
                  >
                    <div className="rounded-xl bg-blue-100 p-4 text-blue-700">
                      <ShieldCheck size={28} />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">
                        Admin Login
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Access the TiffinBox administration dashboard.
                      </p>
                    </div>

                    <ArrowRight
                      size={20}
                      className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-green-700"
                    />
                  </button>
                </div>

                {error && (
                  <p className="mt-4 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <p className="mt-8 text-center text-sm text-gray-500">
                  New to TiffinBox?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-green-700 hover:underline"
                  >
                    Create Account
                  </Link>
                </p>
              </>
            ) : (
              <>
                {/* Back Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole("");
                    setError("");
                    setRememberMe(false);
                  }}
                  className="mb-7 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
                >
                  <ArrowLeft size={17} />
                  Change account type
                </button>

                {/* Login Heading */}
                <div className="mb-7">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    {selectedRole === "customer" ? (
                      <UserRound size={28} />
                    ) : (
                      <Store size={28} />
                    )}
                  </div>

                  <h2 className="text-3xl font-bold text-gray-900">
                    {selectedRole === "customer"
                      ? "Customer Login"
                      : "Cloud Kitchen Login"}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    {selectedRole === "customer"
                      ? "Login to discover and order your favourite meals."
                      : "Login to manage your kitchen and business."}
                  </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-5">

                  {/* Email */}
                  <div>
                    <label className="text-sm font-semibold text-gray-700">
                      Email Address
                    </label>

                    <div className="relative mt-2">
                      <Mail
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-semibold text-gray-700">
                        Password
                      </label>

                      <Link
                        to="/forgot-password"
                        className="text-xs font-semibold text-green-700 hover:underline"
                      >
                        Forgot Password?
                      </Link>
                    </div>

                    <div className="relative mt-2">
                      <Lock
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        required
                        autoComplete="current-password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-12 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center justify-between">
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) =>
                          setRememberMe(e.target.checked)
                        }
                        className="h-4 w-4 cursor-pointer accent-green-700"
                      />

                      <span className="text-sm text-gray-600">
                        Remember Me
                      </span>
                    </label>

                    <span className="text-xs text-gray-400">
                      Keep me signed in
                    </span>
                  </div>

                  {/* Error */}
                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 py-3.5 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Signing in..." : "Login"}

                    {!loading && <ArrowRight size={18} />}
                  </button>
                </form>

                {/* Register Link */}
                <p className="mt-7 text-center text-sm text-gray-500">
                  Don't have an account?{" "}
                  <Link
                    to={`/register?role=${selectedRole}`}
                    className="font-semibold text-green-700 hover:underline"
                  >
                    Register Now
                  </Link>
                </p>
              </>
            )}

            {/* Footer */}
            <div className="mt-10 flex items-center justify-center gap-2 text-xs text-gray-400">
              <Utensils size={14} />
              Made for food lovers and kitchen partners
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
