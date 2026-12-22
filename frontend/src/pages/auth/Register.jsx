
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";

import {
  ChefHat,
  UserRound,
  Mail,
  Lock,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  Utensils,
  CheckCircle2,
} from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Change account type
  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setError("");
    setSuccess("");
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Backend Registration
  const handleRegister = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    // Frontend validation
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Select correct backend endpoint
    const endpoint =
      selectedRole === "customer"
        ? "/auth/register"
        : "/auth/owner/register";

    // Only send fields expected by backend
    const registrationData = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      password: form.password,
    };

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        endpoint,
        registrationData
      );

      if (response.data?.success !== true) {
        setError(
          response.data?.message ||
            "Registration failed. Please try again."
        );
        return;
      }

      setSuccess(
        response.data?.message ||
          "Account created successfully!"
      );

      // Clear form after successful registration
      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });

      // Both registration controllers currently call sendToken().
      // Therefore, registration may also authenticate the user.
      // Redirect to the appropriate page.
      setTimeout(() => {
        if (selectedRole === "customer") {
          navigate("/user/dashboard", { replace: true });
        } else {
          navigate("/shop/create", { replace: true });
        }
      }, 1000);

    } catch (err) {
      console.error(
        "Registration Error:",
        err.response?.data || err.message
      );

      if (err.response) {
        setError(
          err.response.data?.message ||
            "Registration failed. Please try again."
        );
      } else if (err.request) {
        setError(
          "Cannot connect to the server. Please check your backend."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf7] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Left Section */}
        <div className="hidden lg:flex flex-col justify-between bg-[#14532d] p-12 text-white">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-white/15 p-3 rounded-xl">
                <Utensils size={28} />
              </div>

              <span className="text-3xl font-bold">
                TiffinBox
              </span>
            </Link>

            <div className="mt-20">
              <h1 className="text-4xl font-bold leading-tight">
                Good food.
                <br />
                Better living.
              </h1>

              <p className="text-green-100 mt-5 text-lg leading-8">
                Join TiffinBox and discover fresh, homemade meals
                from cloud kitchens around you.
              </p>
            </div>

            <div className="mt-12 space-y-5">
              {[
                "Discover nearby cloud kitchens",
                "Order daily meals and monthly plans",
                "Enjoy convenient food subscriptions",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={21} className="text-green-300" />
                  <span className="text-green-50">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-green-200 text-sm">
            Fresh meals, delivered with care.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-6 sm:p-10 lg:p-12">
          <div className="mb-8">
            <Link
              to="/"
              className="lg:hidden inline-flex items-center gap-2 mb-7"
            >
              <div className="bg-green-100 text-green-800 p-2 rounded-lg">
                <Utensils size={22} />
              </div>

              <span className="text-2xl font-bold text-green-900">
                TiffinBox
              </span>
            </Link>

            <h2 className="text-3xl font-bold text-gray-900">
              Create your account
            </h2>

            <p className="text-gray-500 mt-2">
              Join TiffinBox today. It only takes a minute.
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-7">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              I want to register as
            </label>

            <div className="grid grid-cols-2 gap-3">
              {/* Customer */}
              <button
                type="button"
                onClick={() => handleRoleChange("customer")}
                className={`p-4 rounded-xl border-2 text-left transition ${
                  selectedRole === "customer"
                    ? "border-green-700 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <UserRound
                  size={25}
                  className={
                    selectedRole === "customer"
                      ? "text-green-700"
                      : "text-gray-500"
                  }
                />

                <p className="font-semibold mt-3 text-gray-900">
                  Customer
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  Order delicious meals
                </p>
              </button>

              {/* Cloud Kitchen */}
              <button
                type="button"
                onClick={() => handleRoleChange("shop")}
                className={`p-4 rounded-xl border-2 text-left transition ${
                  selectedRole === "shop"
                    ? "border-green-700 bg-green-50"
                    : "border-gray-200 hover:border-green-300"
                }`}
              >
                <ChefHat
                  size={25}
                  className={
                    selectedRole === "shop"
                      ? "text-green-700"
                      : "text-gray-500"
                  }
                />

                <p className="font-semibold mt-3 text-gray-900">
                  Cloud Kitchen
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  Register your kitchen
                </p>
              </button>
            </div>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3"
              >
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div
                role="status"
                className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl p-3"
              >
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-800 hover:bg-green-900 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              {loading ? "Creating Account..." : "Create Account"}

              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-500 mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-800 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

          <p className="text-center text-xs text-gray-400 mt-6">
            By creating an account, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
