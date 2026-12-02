
// import React, { useState } from "react";

// const Login = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     console.log({
//       email,
//       password,
//       rememberMe,
//     });

//     // Connect your login API here
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center
//                     bg-orange-50 px-4 py-10">

//       <div className="w-full max-w-5xl bg-white rounded-2xl
//                       shadow-xl overflow-hidden grid md:grid-cols-2">

//         {/* Left Section */}
//         <div className="hidden md:flex flex-col justify-center
//                         items-center bg-orange-500 text-white p-12">

//           <div className="text-7xl mb-6">🍱</div>

//           <h1 className="text-4xl font-bold mb-4">
//             TiffinDabba
//           </h1>

//           <p className="text-center text-orange-50 text-lg">
//             Homemade food, delivered with love.
//             Fresh meals for your everyday happiness.
//           </p>

//         </div>

//         {/* Right Section */}
//         <div className="p-8 md:p-12">

//           {/* Logo */}
//           <a href="/" className="text-3xl font-bold text-gray-900">
//             tiffin<span className="text-orange-500">Dabba</span>
//           </a>

//           <h2 className="text-3xl font-bold text-gray-800 mt-10">
//             Welcome Back!
//           </h2>

//           <p className="text-gray-500 mt-2 mb-8">
//             Please login to your account.
//           </p>

//           <form onSubmit={handleSubmit}>

//             {/* Email */}
//             <div className="mb-5">
//               <label className="block text-gray-700 font-medium mb-2">
//                 Email Address
//               </label>

//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="w-full px-4 py-3 border border-gray-300
//                            rounded-lg outline-none
//                            focus:border-orange-500
//                            focus:ring-2 focus:ring-orange-100"
//               />
//             </div>

//             {/* Password */}
//             <div className="mb-5">
//               <label className="block text-gray-700 font-medium mb-2">
//                 Password
//               </label>

//               <div className="relative">

//                 <input
//                   type={showPassword ? "text" : "password"}
//                   placeholder="Enter your password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   className="w-full px-4 py-3 pr-16 border
//                              border-gray-300 rounded-lg outline-none
//                              focus:border-orange-500
//                              focus:ring-2 focus:ring-orange-100"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-4 top-1/2
//                              -translate-y-1/2 text-sm
//                              text-orange-600 font-medium"
//                 >
//                   {showPassword ? "Hide" : "Show"}
//                 </button>

//               </div>
//             </div>

//             {/* Remember Me */}
//             <div className="flex items-center justify-between mb-7">

//               <label className="flex items-center gap-2
//                                 text-gray-600 text-sm">
//                 <input
//                   type="checkbox"
//                   checked={rememberMe}
//                   onChange={(e) => setRememberMe(e.target.checked)}
//                   className="accent-orange-500"
//                 />
//                 Remember me
//               </label>

//               <a
//                 href="/forgot-password"
//                 className="text-orange-600 text-sm
//                            hover:underline"
//               >
//                 Forgot Password?
//               </a>

//             </div>

//             {/* Login Button */}
//             <button
//               type="submit"
//               className="w-full bg-orange-500 text-white
//                          py-3 rounded-lg font-semibold
//                          hover:bg-orange-600 transition
//                          duration-300 shadow-md"
//             >
//               Login
//             </button>

//           </form>

//           {/* Signup */}
//           <p className="text-center text-gray-600 mt-8">
//             Don't have an account?

//             <a
//               href="/register"
//               className="text-orange-600 font-semibold ml-1
//                          hover:underline"
//             >
//               Sign Up
//             </a>
//           </p>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;



import React, { useState } from "react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("user");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please enter email and password");
      return;
    }

    const loginData = {
      ...formData,
      role,
      rememberMe,
    };

    console.log("Login Data:", loginData);

    // Connect your login API here
    // POST /api/auth/login
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}

        <div className="hidden md:flex flex-col justify-center items-center bg-orange-500 text-white p-12">

          <div className="text-7xl mb-6">🍱</div>

          <h1 className="text-4xl font-bold mb-4">
            TiffinDabba
          </h1>

          <p className="text-center text-orange-50 text-lg">
            Homemade food, delivered with love.
            Fresh meals for your everyday happiness.
          </p>

        </div>

        {/* Right Section */}

        <div className="p-8 md:p-12">

          {/* Logo */}

          <a href="/" className="text-3xl font-bold text-gray-900">
            tiffin<span className="text-orange-500">Dabba</span>
          </a>

          <h2 className="text-3xl font-bold text-gray-800 mt-8">
            Welcome Back!
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Login to your TiffinDabba account.
          </p>

          {/* Role Selection */}

          <div className="mb-7">

            <h3 className="text-gray-700 font-semibold mb-3">
              Login as
            </h3>

            <div className="grid grid-cols-2 gap-3">

              {/* User Login */}

              <button
                type="button"
                onClick={() => setRole("user")}
                className={`p-4 rounded-xl border-2 text-left transition duration-200 ${
                  role === "user"
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200 hover:border-orange-300"
                }`}
              >
                <div className="text-3xl mb-2">🧑‍🍳</div>

                <h3 className="font-bold text-gray-800">
                  User
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Order fresh homemade meals.
                </p>

                {role === "user" && (
                  <span className="text-orange-600 text-xs font-semibold mt-2 block">
                    ✓ Selected
                  </span>
                )}
              </button>

              {/* Kitchen Login */}

              <button
                type="button"
                onClick={() => setRole("kitchen")}
                className={`p-4 rounded-xl border-2 text-left transition duration-200 ${
                  role === "kitchen"
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200 hover:border-orange-300"
                }`}
              >
                <div className="text-3xl mb-2">🏪</div>

                <h3 className="font-bold text-gray-800">
                  Cloud Kitchen
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Manage your kitchen and orders.
                </p>

                {role === "kitchen" && (
                  <span className="text-orange-600 text-xs font-semibold mt-2 block">
                    ✓ Selected
                  </span>
                )}
              </button>

            </div>

          </div>

          {/* Dynamic Login Heading */}

          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {role === "user"
              ? "User Login"
              : "Cloud Kitchen Login"}
          </h3>

          <p className="text-gray-500 text-sm mb-6">
            {role === "user"
              ? "Access your meals, orders and subscriptions."
              : "Access your kitchen dashboard and manage orders."}
          </p>

          <form onSubmit={handleSubmit}>

            {/* Email */}

            <div className="mb-5">

              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />

            </div>

            {/* Password */}

            <div className="mb-5">

              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 pr-16 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-orange-600 font-medium"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* Remember Me */}

            <div className="flex items-center justify-between mb-7">

              <label className="flex items-center gap-2 text-gray-600 text-sm">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-orange-500"
                />

                Remember me

              </label>

              <a
                href="/forgot-password"
                className="text-orange-600 text-sm hover:underline"
              >
                Forgot Password?
              </a>

            </div>

            {/* Login Button */}

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition duration-300 shadow-md"
            >
              {role === "user"
                ? "Login as User"
                : "Login as Cloud Kitchen"}
            </button>

          </form>

          {/* Signup */}

          <p className="text-center text-gray-600 mt-8">
            Don't have an account?

            <a
              href="/register"
              className="text-orange-600 font-semibold ml-1 hover:underline"
            >
              Sign Up
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
