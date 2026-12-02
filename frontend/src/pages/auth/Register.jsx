
// import React, { useState } from "react";

// const Register = () => {
//   const [showPassword, setShowPassword] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [agree, setAgree] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     if (!agree) {
//       alert("Please accept the terms and conditions");
//       return;
//     }

//     console.log(formData);

//     // Connect your signup API here
//   };

//   return (
//     <div className="min-h-screen bg-orange-50 flex
//                     items-center justify-center px-4 py-10">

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
//             Good food brings happiness.
//             Join us and enjoy fresh homemade meals
//             delivered to your doorstep.
//           </p>

//         </div>

//         {/* Right Section */}

//         <div className="p-8 md:p-12">

//           {/* Logo */}

//           <a href="/" className="text-3xl font-bold text-gray-900">
//             tiffin<span className="text-orange-500">Dabba</span>
//           </a>

//           <h2 className="text-3xl font-bold text-gray-800 mt-8">
//             Create Account
//           </h2>

//           <p className="text-gray-500 mt-2 mb-7">
//             Enter your details to get started.
//           </p>

//           <form onSubmit={handleSubmit}>

//             {/* Full Name */}

//             <div className="mb-4">
//               <label className="block text-gray-700
//                                 font-medium mb-2">
//                 Full Name
//               </label>

//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Enter your full name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-3 border
//                            border-gray-300 rounded-lg outline-none
//                            focus:border-orange-500
//                            focus:ring-2 focus:ring-orange-100"
//               />
//             </div>

//             {/* Email */}

//             <div className="mb-4">
//               <label className="block text-gray-700
//                                 font-medium mb-2">
//                 Email Address
//               </label>

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Enter your email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-3 border
//                            border-gray-300 rounded-lg outline-none
//                            focus:border-orange-500
//                            focus:ring-2 focus:ring-orange-100"
//               />
//             </div>

//             {/* Phone Number */}

//             <div className="mb-4">
//               <label className="block text-gray-700
//                                 font-medium mb-2">
//                 Phone Number
//               </label>

//               <input
//                 type="tel"
//                 name="phone"
//                 placeholder="Enter your phone number"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//                 pattern="[0-9]{10}"
//                 title="Enter a valid 10-digit phone number"
//                 className="w-full px-4 py-3 border
//                            border-gray-300 rounded-lg outline-none
//                            focus:border-orange-500
//                            focus:ring-2 focus:ring-orange-100"
//               />
//             </div>

//             {/* Password */}

//             <div className="mb-4">
//               <label className="block text-gray-700
//                                 font-medium mb-2">
//                 Password
//               </label>

//               <div className="relative">

//                 <input
//                   type={showPassword ? "text" : "password"}
//                   name="password"
//                   placeholder="Create a password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   minLength={8}
//                   className="w-full px-4 py-3 pr-16 border
//                              border-gray-300 rounded-lg outline-none
//                              focus:border-orange-500
//                              focus:ring-2 focus:ring-orange-100"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-4 top-1/2
//                              -translate-y-1/2 text-orange-600
//                              text-sm font-medium"
//                 >
//                   {showPassword ? "Hide" : "Show"}
//                 </button>

//               </div>
//             </div>

//             {/* Confirm Password */}

//             <div className="mb-5">
//               <label className="block text-gray-700
//                                 font-medium mb-2">
//                 Confirm Password
//               </label>

//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="confirmPassword"
//                 placeholder="Confirm your password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 required
//                 className="w-full px-4 py-3 border
//                            border-gray-300 rounded-lg outline-none
//                            focus:border-orange-500
//                            focus:ring-2 focus:ring-orange-100"
//               />
//             </div>

//             {/* Terms */}

//             <div className="mb-6">
//               <label className="flex items-start gap-2
//                                 text-gray-600 text-sm">

//                 <input
//                   type="checkbox"
//                   checked={agree}
//                   onChange={(e) => setAgree(e.target.checked)}
//                   className="mt-1 accent-orange-500"
//                 />

//                 <span>
//                   I agree to the
//                   <a href="/terms"
//                      className="text-orange-600 font-medium mx-1">
//                     Terms & Conditions
//                   </a>
//                 </span>

//               </label>
//             </div>

//             {/* Signup Button */}

//             <button
//               type="submit"
//               className="w-full bg-orange-500 text-white
//                          py-3 rounded-lg font-semibold
//                          hover:bg-orange-600 transition
//                          duration-300 shadow-md"
//             >
//               Create Account
//             </button>

//           </form>

//           {/* Login Link */}

//           <p className="text-center text-gray-600 mt-7">
//             Already have an account?

//             <a
//               href="/login"
//               className="text-orange-600 font-semibold ml-1
//                          hover:underline"
//             >
//               Login
//             </a>
//           </p>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;



import React, { useState } from "react";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    role: "user",
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [agree, setAgree] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!agree) {
      alert("Please accept the terms and conditions");
      return;
    }

    const { confirmPassword, ...registrationData } = formData;

    console.log("Registration Data:", registrationData);

    // Connect your signup API here
    // POST /api/auth/register
    // registrationData contains role: "user" or "kitchen"
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Section */}

        <div className="hidden md:flex flex-col justify-center items-center bg-orange-500 text-white p-12">

          <div className="text-7xl mb-6">🍱</div>

          <h1 className="text-4xl font-bold mb-4">
            TiffinDabba
          </h1>

          <p className="text-center text-orange-50 text-lg">
            Good food brings happiness.
            Join us and enjoy fresh homemade meals
            delivered to your doorstep.
          </p>

        </div>

        {/* Right Section */}

        <div className="p-8 md:p-12">

          {/* Logo */}

          <a href="/" className="text-3xl font-bold text-gray-900">
            tiffin<span className="text-orange-500">Dabba</span>
          </a>

          <h2 className="text-3xl font-bold text-gray-800 mt-8">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2 mb-6">
            Choose how you want to join TiffinDabba.
          </p>

          {/* Role Selection */}

          <div className="grid grid-cols-2 gap-3 mb-7">

            {/* User Option */}

            <button
              type="button"
              onClick={() =>
                setFormData({ ...formData, role: "user" })
              }
              className={`p-4 rounded-xl border-2 text-left transition duration-200 ${
                formData.role === "user"
                  ? "border-orange-500 bg-orange-50"
                  : "border-gray-200 hover:border-orange-300"
              }`}
            >
              <div className="text-3xl mb-2">🧑‍🍳</div>

              <h3 className="font-bold text-gray-800">
                Register as User
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Discover and order homemade meals.
              </p>

              {formData.role === "user" && (
                <span className="text-orange-600 text-xs font-semibold mt-2 block">
                  ✓ Selected
                </span>
              )}
            </button>

            {/* Cloud Kitchen Option */}

            <button
              type="button"
              onClick={() =>
                setFormData({ ...formData, role: "kitchen" })
              }
              className={`p-4 rounded-xl border-2 text-left transition duration-200 ${
                formData.role === "kitchen"
                  ? "border-orange-500 bg-orange-50"
                  : "border-gray-200 hover:border-orange-300"
              }`}
            >
              <div className="text-3xl mb-2">🏪</div>

              <h3 className="font-bold text-gray-800">
                Cloud Kitchen
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Register your kitchen and sell meals.
              </p>

              {formData.role === "kitchen" && (
                <span className="text-orange-600 text-xs font-semibold mt-2 block">
                  ✓ Selected
                </span>
              )}
            </button>

          </div>

          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {formData.role === "user"
              ? "User Registration"
              : "Cloud Kitchen Registration"}
          </h3>

          <p className="text-gray-500 text-sm mb-6">
            {formData.role === "user"
              ? "Enter your details to start ordering."
              : "Enter your details to register your kitchen."}
          </p>

          <form onSubmit={handleSubmit}>

            {/* Full Name */}

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Email */}

            <div className="mb-4">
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

            {/* Phone */}

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Password */}

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  className="w-full px-4 py-3 pr-16 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-orange-600 text-sm font-medium"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}

            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-2">
                Confirm Password
              </label>

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Terms */}

            <div className="mb-6">
              <label className="flex items-start gap-2 text-gray-600 text-sm">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="mt-1 accent-orange-500"
                />

                <span>
                  I agree to the
                  <a
                    href="/terms"
                    className="text-orange-600 font-medium mx-1"
                  >
                    Terms & Conditions
                  </a>
                </span>
              </label>
            </div>

            {/* Submit */}

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition duration-300 shadow-md"
            >
              {formData.role === "user"
                ? "Create User Account"
                : "Register Your Kitchen"}
            </button>

          </form>

          {/* Login */}

          <p className="text-center text-gray-600 mt-7">
            Already have an account?

            <a
              href="/login"
              className="text-orange-600 font-semibold ml-1 hover:underline"
            >
              Login
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;