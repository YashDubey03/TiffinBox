
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  Store,
  MapPin,
  Phone,
  Mail,
  Clock,
  Utensils,
  Upload,
  ArrowRight,
  CheckCircle2,
  ChefHat,
  FileCheck,
  UserRound,
  Image as ImageIcon,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

// ==========================================
// INITIAL FORM DATA
// ==========================================

const initialForm = {
  shopName: "",
  shopType: "cloud-kitchen",
  description: "",

  ownerName: "",
  personalPhone: "",
  personalEmail: "",
  dateOfBirth: "",
  gender: "",

  personalAddressLine1: "",
  personalAddressLine2: "",
  personalCity: "",
  personalState: "",
  personalPincode: "",
  personalCountry: "India",

  phone: "",
  email: "",

  address: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",

  deliveryLocations: "",

  openingTime: "09:00",
  closingTime: "22:00",

  addressProofType: "",
};

// ==========================================
// INPUT STYLE
// ==========================================

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-50";

// ==========================================
// REUSABLE FIELD
// ==========================================

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = true,
  ...props
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="text-sm font-semibold text-gray-700"
      >
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={inputClass}
        {...props}
      />
    </div>
  );
}

// ==========================================
// REUSABLE IMAGE UPLOAD
// ==========================================

function ImageUpload({
  title,
  description,
  preview,
  onChange,
  inputId,
  icon: Icon,
}) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-bold text-gray-900">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-gray-500">
          {description}
        </p>
      </div>

      <label
        htmlFor={inputId}
        className="flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-center transition hover:border-green-500 hover:bg-green-50"
      >
        {preview ? (
          <img
            src={preview}
            alt={title}
            className="h-52 w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center p-5">
            <Icon size={30} className="mb-3 text-green-700" />

            <span className="text-sm font-semibold text-gray-700">
              Click to upload image
            </span>

            <span className="mt-1 text-xs text-gray-400">
              PNG, JPG or WEBP (Maximum 5 MB)
            </span>
          </div>
        )}
      </label>

      <input
        id={inputId}
        name={inputId}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={onChange}
        className="hidden"
      />

      {preview && (
        <p className="text-xs font-medium text-green-700">
          {preview.startsWith("blob:")
            ? "New image selected."
            : "Existing image available. Select another image to replace it."}
        </p>
      )}
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function ShopResubmit() {
  const navigate = useNavigate();
  const location = useLocation();

  const isResubmission = true;

  const routeShopData = location.state?.shopData || null;

  const [form, setForm] = useState(initialForm);

  const [shopId, setShopId] = useState(
    location.state?.shopId || routeShopData?._id || ""
  );

  const [existingShop, setExistingShop] = useState(null);

  // IMAGE FILE STATES
  const [licenceImage, setLicenceImage] = useState(null);
  const [kitchenImage, setKitchenImage] = useState(null);
  const [addressProofImage, setAddressProofImage] = useState(null);

  // IMAGE PREVIEW STATES
  const [licencePreview, setLicencePreview] = useState("");
  const [kitchenPreview, setKitchenPreview] = useState("");
  const [addressProofPreview, setAddressProofPreview] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [loadingShop, setLoadingShop] = useState(true);

  // ==========================================
  // IMAGE URL HELPER
  // ==========================================

  const getImageUrl = (image) => {
    if (typeof image === "string") return image;
    return image?.url || "";
  };

  // ==========================================
  // POPULATE EXISTING SHOP DATA
  // ==========================================

  const fillShopForm = (shop) => {
    if (!shop) return;

    setExistingShop(shop);
    setShopId(shop._id || "");

    const personal = shop.personalInformation || {};
    const residential = shop.residentialAddress || {};

    const formatDate = (date) => {
      if (!date) return "";
      return String(date).substring(0, 10);
    };

    const deliveryLocations = Array.isArray(
      shop.deliveryLocations
    )
      ? shop.deliveryLocations.join(", ")
      : shop.deliveryLocations || "";

    setForm({
      shopName: shop.shopName || "",
      shopType: shop.shopType || "cloud-kitchen",
      description: shop.description || "",

      ownerName: shop.ownerName || "",

      // IMPORTANT: These fields are nested in your Shop model
      personalPhone: personal.phone || shop.personalPhone || "",
      personalEmail: personal.email || shop.personalEmail || "",
      dateOfBirth: formatDate(
        personal.dateOfBirth || shop.dateOfBirth
      ),
      gender: personal.gender || shop.gender || "",

      personalAddressLine1:
        residential.addressLine1 ||
        shop.personalAddressLine1 ||
        "",

      personalAddressLine2:
        residential.addressLine2 ||
        shop.personalAddressLine2 ||
        "",

      personalCity:
        residential.city || shop.personalCity || "",

      personalState:
        residential.state || shop.personalState || "",

      personalPincode:
        residential.pincode || shop.personalPincode || "",

      personalCountry:
        residential.country || shop.personalCountry || "India",

      phone: shop.phone || "",
      email: shop.email || "",

      address: shop.address || "",
      city: shop.city || "",
      state: shop.state || "",
      pincode: shop.pincode || "",
      country: shop.country || "India",

      deliveryLocations,

      openingTime: shop.openingTime || "09:00",
      closingTime: shop.closingTime || "22:00",

      addressProofType: shop.addressProofType || "",
    });

    // EXISTING IMAGE PREVIEWS
    setLicencePreview(getImageUrl(shop.licenceImage));
    setKitchenPreview(getImageUrl(shop.kitchenImage));
    setAddressProofPreview(getImageUrl(shop.addressProofImage));
  };

  // ==========================================
  // FETCH EXISTING SHOP
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const loadExistingShop = async () => {
      try {
        let shop = routeShopData;
        let currentShopId =
          location.state?.shopId || routeShopData?._id || "";

        // If shop ID is not available, fetch application status
        if (!currentShopId) {
          const statusResponse = await axiosInstance.get(
            "/shop/application-status",
            { withCredentials: true }
          );

          shop =
            statusResponse.data?.application?.shop ||
            statusResponse.data?.shop ||
            statusResponse.data?.application ||
            null;

          currentShopId =
            shop?._id ||
            statusResponse.data?.shopId ||
            "";
        }

        // Fetch complete profile using shop ID
        if (currentShopId) {
          const response = await axiosInstance.get(
            `/shop/${currentShopId}/profile`,
            { withCredentials: true }
          );

          if (!response.data.success || !response.data.shop) {
            throw new Error(
              response.data.message || "Unable to fetch shop profile"
            );
          }

          shop = response.data.shop;
        }

        if (isMounted && shop) {
          // console.log("EXISTING SHOP PROFILE:", shop);
          fillShopForm(shop);
        } else if (isMounted && currentShopId) {
          setShopId(currentShopId);
        }
      } catch (error) {
        // console.error(
        //   "SHOP PROFILE FETCH ERROR:",
        //   error.response?.data || error.message
        // );
      } finally {
        if (isMounted) {
          setLoadingShop(false);
        }
      }
    };

    loadExistingShop();

    return () => {
      isMounted = false;
    };
  }, []);

  // ==========================================
  // CLEAN UP OBJECT URLS
  // ==========================================

  useEffect(() => {
    return () => {
      [
        licencePreview,
        kitchenPreview,
        addressProofPreview,
      ].forEach((url) => {
        if (url?.startsWith("blob:")) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [
    licencePreview,
    kitchenPreview,
    addressProofPreview,
  ]);

  // ==========================================
  // HANDLE NORMAL INPUT CHANGES
  // ==========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==========================================
  // HANDLE IMAGE UPLOAD
  // ==========================================

  const handleImageChange = (event, imageType) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    if (imageType === "licence") {
      setLicenceImage(file);
      setLicencePreview(previewUrl);
    }

    if (imageType === "kitchen") {
      setKitchenImage(file);
      setKitchenPreview(previewUrl);
    }

    if (imageType === "addressProof") {
      setAddressProofImage(file);
      setAddressProofPreview(previewUrl);
    }
  };

  // ==========================================
  // HANDLE FORM SUBMISSION
  // ==========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    if (loadingShop) {
      alert("Please wait while your shop details load.");
      return;
    }

    // ==========================================
    // RESUBMISSION SHOP ID VALIDATION
    // ==========================================

    const finalShopId = shopId || existingShop?._id;

    if (isResubmission && !finalShopId) {
      alert(
        "Shop ID not found. Please reopen your application and try again."
      );
      return;
    }

    // ==========================================
    // PHONE VALIDATION
    // ==========================================

    if (!/^[0-9]{10}$/.test(form.phone.trim())) {
      alert("Please enter a valid 10-digit business mobile number.");
      return;
    }

    if (!/^[0-9]{10}$/.test(form.personalPhone.trim())) {
      alert("Please enter a valid 10-digit personal mobile number.");
      return;
    }

    // ==========================================
    // PINCODE VALIDATION
    // ==========================================

    if (!/^[0-9]{6}$/.test(form.pincode.trim())) {
      alert("Please enter a valid 6-digit kitchen PIN code.");
      return;
    }

    if (!/^[0-9]{6}$/.test(form.personalPincode.trim())) {
      alert("Please enter a valid 6-digit residential PIN code.");
      return;
    }

    // ==========================================
    // IMAGE VALIDATION
    // ==========================================

    // New registration: all three new files are required.
    // Resubmission: existing images can remain unchanged.

    if (!isResubmission) {
      const missingImages = [];

      if (!licenceImage) {
        missingImages.push("Food Safety Licence Image");
      }

      if (!kitchenImage) {
        missingImages.push("Kitchen Photograph");
      }

      if (!addressProofImage) {
        missingImages.push("Address Proof Image");
      }

      if (missingImages.length > 0) {
        alert(
          `Please upload all three required documents:\n\n${missingImages.join("\n")}`
        );
        return;
      }
    } else {
      const missingImages = [];

      if (!licenceImage && !licencePreview) {
        missingImages.push("Food Safety Licence Image");
      }

      if (!kitchenImage && !kitchenPreview) {
        missingImages.push("Kitchen Photograph");
      }

      if (!addressProofImage && !addressProofPreview) {
        missingImages.push("Address Proof Image");
      }

      if (missingImages.length > 0) {
        alert(
          `Please provide the following documents:\n\n${missingImages.join("\n")}`
        );
        return;
      }
    }

    // ==========================================
    // OTHER VALIDATIONS
    // ==========================================

    if (!["male", "female", "other"].includes(form.gender)) {
      alert("Please select a valid gender.");
      return;
    }

    if (!form.description.trim()) {
      alert("Please enter your kitchen description.");
      return;
    }

    if (!form.addressProofType) {
      alert("Please select your address proof document type.");
      return;
    }

    if (!form.deliveryLocations.trim()) {
      alert("Please enter at least one delivery location.");
      return;
    }

    // ==========================================
    // CREATE FORMDATA
    // ==========================================

    setSubmitting(true);

    try {
      const formData = new FormData();

      // Append all text fields
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value ?? "");
      });

      // Append only newly selected images.
      // Existing image URLs are already stored in MongoDB.

      if (licenceImage) {
        formData.append("licenceImage", licenceImage);
      }

      if (kitchenImage) {
        formData.append("kitchenImage", kitchenImage);
      }

      if (addressProofImage) {
        formData.append("addressProofImage", addressProofImage);
      }

      // ==========================================
      // DEBUGGING
      // ==========================================

      // console.group("TIFFINBOX SHOP SUBMISSION");

      // console.log("Is Resubmission:", isResubmission);
      // console.log("Shop ID:", finalShopId);
      // console.log("Existing Shop:", existingShop);
      // console.log("Form Values:", { ...form });

      // console.group("FormData Entries");

      for (const [key, value] of formData.entries()) {
        // console.log(
        //   key,
        //   value instanceof File
        //     ? {
        //         name: value.name,
        //         type: value.type,
        //         size: `${(value.size / 1024).toFixed(2)} KB`,
        //       }
        //     : value
        // );
      }

      // console.groupEnd();
      // console.groupEnd();

      // DOCUMENT / SHOP APPLICATION RESUBMISSION API ONLY
      const response = await axiosInstance.put(
        `/shop/${finalShopId}/profile`,
        formData,
        { withCredentials: true }
      );

      // ==========================================
      // SUCCESS RESPONSE
      // ==========================================

      if (response.data.success) {
        // console.log(
        //   isResubmission
        //     ? "SHOP RESUBMISSION SUCCESS:"
        //     : "SHOP CREATION SUCCESS:",
        //   response.data
        // );

        alert(
          response.data.message ||
            (isResubmission
              ? "Shop application updated successfully."
              : "Shop registration submitted successfully.")
        );

        navigate("/owner/application-status");
      } else {
        alert(
          response.data.message || "Something went wrong."
        );
      }
    } catch (error) {
      // console.error(
      //   isResubmission
      //     ? "SHOP UPDATE ERROR:"
      //     : "SHOP CREATION ERROR:",
      //   error.response?.data || error.message
      // );

      const errorData = error.response?.data;

      let errorMessage =
        errorData?.message ||
        "Something went wrong while submitting your shop details.";

      if (errorData?.missingFields?.length) {
        errorMessage +=
          "\n\nMissing fields:\n" +
          errorData.missingFields.join(", ");
      }

      if (errorData?.errors?.length) {
        errorMessage +=
          "\n\n" + errorData.errors.join("\n");
      }

      alert(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (loadingShop) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7faf7]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-green-700" />

          <p className="text-sm font-semibold text-gray-700">
            Checking your kitchen details...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="min-h-screen bg-[#f7faf7]">

      {/* HEADER */}

      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-700 text-white">
              <Utensils size={21} />
            </span>

            <span className="text-xl font-extrabold tracking-tight text-gray-900">
              Tiffin<span className="text-green-700">Box</span>
            </span>
          </button>

          <div className="hidden items-center gap-2 text-sm text-gray-500 sm:flex">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            Kitchen Document Resubmission
          </div>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-sm font-semibold text-green-700 hover:text-green-800"
          >
            Already registered? Login
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">

        {/* PAGE HEADING */}

        <div className="mb-9 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-800">
            <ChefHat size={15} />
            UPDATE YOUR TIFFINBOX APPLICATION
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {isResubmission ? "Update your " : "Let's set up your "}
            <span className="text-green-700">kitchen.</span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
            {isResubmission
              ? "Review your existing information, make the required changes and update your application."
              : "Tell us about your cloud kitchen. Add your details to start receiving orders from customers in your area."}
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">

          {/* REGISTRATION FORM */}

          <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
          >

            {/* 1. KITCHEN DETAILS */}

            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <Store size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Kitchen details
                  </h2>
                  <p className="text-xs text-gray-500">
                    Basic information about your business
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Kitchen / Shop Name"
                  name="shopName"
                  value={form.shopName}
                  onChange={handleChange}
                  placeholder="e.g. Maa Ki Rasoi"
                />

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Kitchen Type <span className="text-red-500">*</span>
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        value: "cloud-kitchen",
                        title: "Cloud Kitchen",
                        description: "Delivery-focused kitchen",
                      },
                      {
                        value: "home-kitchen",
                        title: "Home Kitchen",
                        description: "Homemade meals from home",
                      },
                    ].map((item) => (
                      <label
                        key={item.value}
                        className={`cursor-pointer rounded-xl border p-4 transition ${
                          form.shopType === item.value
                            ? "border-green-600 bg-green-50 ring-2 ring-green-100"
                            : "border-gray-200 hover:border-green-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="shopType"
                          value={item.value}
                          checked={form.shopType === item.value}
                          onChange={handleChange}
                          className="sr-only"
                        />

                        <span className="block text-sm font-bold text-gray-900">
                          {item.title}
                        </span>

                        <span className="mt-1 block text-xs text-gray-500">
                          {item.description}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <label
                    htmlFor="description"
                    className="text-sm font-semibold text-gray-700"
                  >
                    About Your Kitchen <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={4}
                    maxLength={500}
                    required
                    placeholder="Tell customers what makes your food special..."
                    className={`${inputClass} resize-none`}
                  />

                  <p className="text-right text-xs text-gray-400">
                    {form.description.length}/500
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* 2. PERSONAL INFORMATION */}

            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <UserRound size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Personal information
                  </h2>
                  <p className="text-xs text-gray-500">
                    Owner's identity and residential details
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Owner's Full Name"
                  name="ownerName"
                  value={form.ownerName}
                  onChange={handleChange}
                  placeholder="Enter full legal name"
                />

                <Field
                  label="Personal Mobile Number"
                  name="personalPhone"
                  value={form.personalPhone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  type="tel"
                  maxLength={10}
                  pattern="[0-9]{10}"
                />

                <Field
                  label="Personal Email"
                  name="personalEmail"
                  value={form.personalEmail}
                  onChange={handleChange}
                  placeholder="yourname@example.com"
                  type="email"
                />

                <Field
                  label="Date of Birth"
                  name="dateOfBirth"
                  value={form.dateOfBirth}
                  onChange={handleChange}
                  type="date"
                />

                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Gender <span className="text-red-500">*</span>
                  </label>

                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="my-7 border-t border-gray-100" />

              <h3 className="mb-4 font-bold text-gray-900">
                Residential Address
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field
                    label="Address Line 1"
                    name="personalAddressLine1"
                    value={form.personalAddressLine1}
                    onChange={handleChange}
                    placeholder="House number, building, street name"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Field
                    label="Address Line 2"
                    name="personalAddressLine2"
                    value={form.personalAddressLine2}
                    onChange={handleChange}
                    placeholder="Area, locality, landmark"
                    required={false}
                  />
                </div>

                <Field
                  label="City"
                  name="personalCity"
                  value={form.personalCity}
                  onChange={handleChange}
                  placeholder="Enter city"
                />

                <Field
                  label="State"
                  name="personalState"
                  value={form.personalState}
                  onChange={handleChange}
                  placeholder="Enter state"
                />

                <Field
                  label="PIN Code"
                  name="personalPincode"
                  value={form.personalPincode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  maxLength={6}
                  pattern="[0-9]{6}"
                />

                <Field
                  label="Country"
                  name="personalCountry"
                  value={form.personalCountry}
                  onChange={handleChange}
                  placeholder="Enter country"
                />
              </div>

              <div className="my-7 border-t border-gray-100" />

              <h3 className="mb-4 font-bold text-gray-900">
                Address verification
              </h3>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Address Proof Document{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <select
                    name="addressProofType"
                    value={form.addressProofType}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select document type</option>
                    <option value="aadhaar-card">Aadhaar Card</option>
                    <option value="voter-id">Voter ID</option>
                    <option value="driving-licence">Driving Licence</option>
                    <option value="passport">Passport</option>
                  </select>
                </div>

                <ImageUpload
                  title="Upload Address Proof"
                  description="Upload a clear image of your selected address proof document. Maximum 5 MB."
                  preview={addressProofPreview}
                  inputId="addressProofImage"
                  icon={FileCheck}
                  onChange={(event) =>
                    handleImageChange(event, "addressProof")
                  }
                />

                {addressProofImage && (
                  <p className="text-xs text-gray-500">
                    Selected file: {addressProofImage.name}
                  </p>
                )}
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* 3. BUSINESS CONTACT */}

            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <Phone size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Business contact information
                  </h2>
                  <p className="text-xs text-gray-500">
                    Contact details for your kitchen business
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Business Mobile Number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  type="tel"
                  maxLength={10}
                  pattern="[0-9]{10}"
                />

                <Field
                  label="Business Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="kitchen@example.com"
                  type="email"
                />
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* 4. KITCHEN LOCATION */}

            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <MapPin size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Kitchen location
                  </h2>
                  <p className="text-xs text-gray-500">
                    Where your food will be prepared
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field
                    label="Kitchen Address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House / building, street, area"
                  />
                </div>

                <Field
                  label="City"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                />

                <Field
                  label="State"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                />

                <Field
                  label="PIN Code"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="6-digit PIN code"
                  maxLength={6}
                  pattern="[0-9]{6}"
                />

                <Field
                  label="Country"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  placeholder="Enter country"
                />

                <div className="space-y-2 sm:col-span-2">
                  <label
                    htmlFor="deliveryLocations"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Delivery Locations{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="deliveryLocations"
                    name="deliveryLocations"
                    value={form.deliveryLocations}
                    onChange={handleChange}
                    required
                    rows={3}
                    placeholder="Example: Vijay Nagar, Scheme 54, Palasia"
                    className={`${inputClass} resize-none`}
                  />

                  <p className="text-xs text-gray-400">
                    Enter multiple delivery areas separated by commas.
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* 5. OPERATING HOURS */}

            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <Clock size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Operating hours
                  </h2>
                  <p className="text-xs text-gray-500">
                    Your usual kitchen timings
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Opening Time"
                  name="openingTime"
                  value={form.openingTime}
                  onChange={handleChange}
                  type="time"
                />

                <Field
                  label="Closing Time"
                  name="closingTime"
                  value={form.closingTime}
                  onChange={handleChange}
                  type="time"
                />
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* 6. FOOD SAFETY LICENCE */}

            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <FileCheck size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Food Safety Licence
                  </h2>
                  <p className="text-xs text-gray-500">
                    Upload your FSSAI licence or other accepted food safety document.
                  </p>
                </div>
              </div>

              <ImageUpload
                title="FSSAI / Other Licence Image"
                description="Upload a clear photograph of your food safety licence. Maximum 5 MB."
                preview={licencePreview}
                inputId="licenceImage"
                icon={Upload}
                onChange={(event) =>
                  handleImageChange(event, "licence")
                }
              />

              {licenceImage && (
                <p className="mt-2 text-xs text-gray-500">
                  Selected file: {licenceImage.name}
                </p>
              )}
            </section>

            <div className="border-t border-gray-100" />

            {/* 7. KITCHEN IMAGE */}

            <section>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <ImageIcon size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Kitchen Cover Image
                  </h2>
                  <p className="text-xs text-gray-500">
                    Upload an actual photograph of your kitchen.
                  </p>
                </div>
              </div>

              <ImageUpload
                title="Kitchen Photograph"
                description="Upload a clear photograph of your kitchen or food preparation area. Maximum 5 MB."
                preview={kitchenPreview}
                inputId="kitchenImage"
                icon={ImageIcon}
                onChange={(event) =>
                  handleImageChange(event, "kitchen")
                }
              />

              {kitchenImage && (
                <p className="mt-2 text-xs text-gray-500">
                  Selected file: {kitchenImage.name}
                </p>
              )}
            </section>

            {/* SUBMIT BUTTON */}

            <div className="flex flex-col gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-gray-500">
                Your kitchen details and documents will be reviewed by the
                TiffinBox admin before activation.
              </p>

              <button
                type="submit"
                disabled={submitting || loadingShop}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Please wait..."
                  : isResubmission
                  ? "Update & Resubmit Application"
                  : "Submit for Approval"}

                <ArrowRight size={17} />
              </button>
            </div>
          </form>

          {/* SIDEBAR */}

          <aside className="space-y-5 lg:sticky lg:top-6">

            <div className="overflow-hidden rounded-2xl bg-green-800 p-6 text-white">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <ChefHat size={25} />
              </div>

              <h3 className="text-xl font-bold">
                Grow your food business
              </h3>

              <p className="mt-2 text-sm leading-6 text-green-100">
                Join TiffinBox and make your daily meals available to more
                customers in your area.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  "Manage daily food menus",
                  "Offer monthly meal subscriptions",
                  "Track orders and earnings",
                  "Build relationships with customers",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-green-300"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="font-bold text-gray-900">
                What happens next?
              </h3>

              <div className="mt-5 space-y-5">
                {[
                  [
                    "01",
                    "Submit details",
                    "Provide your kitchen information and documents.",
                  ],
                  [
                    "02",
                    "Admin review",
                    "Our team reviews your licence and kitchen details.",
                  ],
                  [
                    "03",
                    "Kitchen approval",
                    "After approval, you can complete your kitchen setup.",
                  ],
                  [
                    "04",
                    "Start selling",
                    "Add your menu and start receiving orders.",
                  ],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-50 text-xs font-bold text-green-700">
                      {number}
                    </span>

                    <div>
                      <p className="text-sm font-bold text-gray-800">
                        {title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-amber-900">
              <Mail size={18} className="mt-0.5 shrink-0" />

              <p className="text-xs leading-5">
                Make sure your phone number and email are correct. We'll use
                them for important kitchen updates.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
