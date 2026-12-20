
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Image as ImageIcon,
} from "lucide-react";

const initialForm = {
  shopName: "",
  ownerName: "",
  shopType: "cloud-kitchen",
  description: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  deliveryLocations: "",
  openingTime: "09:00",
  closingTime: "22:00",
};

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-600 focus:ring-4 focus:ring-green-50";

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
      <label htmlFor={name} className="text-sm font-semibold text-gray-700">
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

// Reusable image upload component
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
              PNG, JPG or JPEG (Maximum 5 MB)
            </span>
          </div>
        )}
      </label>

      <input
        id={inputId}
        type="file"
        accept="image/png,image/jpeg"
        onChange={onChange}
        className="hidden"
        required
      />

      {preview && (
        <p className="text-xs font-medium text-green-700">
          Image selected successfully.
        </p>
      )}
    </div>
  );
}

export default function ShopCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);

  // Separate image states
  const [licenceImage, setLicenceImage] = useState(null);
  const [kitchenImage, setKitchenImage] = useState(null);

  // Separate image previews
  const [licencePreview, setLicencePreview] = useState("");
  const [kitchenPreview, setKitchenPreview] = useState("");

  const [submitting, setSubmitting] = useState(false);

  // Handle normal input fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Validate and handle uploaded images
  const handleImageChange = (event, imageType) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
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
      if (licencePreview) URL.revokeObjectURL(licencePreview);

      setLicenceImage(file);
      setLicencePreview(previewUrl);
    }

    if (imageType === "kitchen") {
      if (kitchenPreview) URL.revokeObjectURL(kitchenPreview);

      setKitchenImage(file);
      setKitchenPreview(previewUrl);
    }
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.pincode.length !== 6) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (form.phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!licenceImage || !kitchenImage) {
      alert("Please upload both licence and kitchen images.");
      return;
    }

    setSubmitting(true);

    try {
      // Create multipart form data
      const formData = new FormData();

      // Append all normal form fields
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // Append both images separately
      formData.append("licenceImage", licenceImage);
      formData.append("kitchenImage", kitchenImage);

      // Complete form data for console
      const completeFormData = Object.fromEntries(
        formData.entries()
      );

      console.group("========== TIFFINBOX SHOP REGISTRATION ==========");

      console.log("Complete Form Data:", completeFormData);

      console.log("All Input Fields:", form);

      console.log("Licence Image:", licenceImage);
      console.log("Kitchen Image:", kitchenImage);

      console.log("Licence Image Details:", {
        name: licenceImage.name,
        type: licenceImage.type,
        size: `${(licenceImage.size / 1024).toFixed(2)} KB`,
      });

      console.log("Kitchen Image Details:", {
        name: kitchenImage.name,
        type: kitchenImage.type,
        size: `${(kitchenImage.size / 1024).toFixed(2)} KB`,
      });

      console.log("FormData Entries:");

      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      console.groupEnd();

      // Backend API integration will be added next.
      alert(
        "Kitchen details validated successfully! Check your browser console."
      );

    } catch (error) {
      console.error("Shop creation error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7faf7]">

      {/* Header */}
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
            Kitchen Partner Registration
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

        {/* Page Heading */}
        <div className="mb-9 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-800">
            <ChefHat size={15} />
            BECOME A TIFFINBOX PARTNER
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Let's set up your{" "}
            <span className="text-green-700">kitchen.</span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
            Tell us about your cloud kitchen. Add your details to start
            receiving orders from customers in your area.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">

          {/* Registration Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8"
          >

            {/* 1. Kitchen Details */}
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

                <Field
                  label="Owner Name"
                  name="ownerName"
                  value={form.ownerName}
                  onChange={handleChange}
                  placeholder="Enter owner's full name"
                />

                {/* Kitchen Type */}
                <div className="space-y-2 sm:col-span-2">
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

                {/* Description */}
                <div className="space-y-2 sm:col-span-2">
                  <label
                    htmlFor="description"
                    className="text-sm font-semibold text-gray-700"
                  >
                    About Your Kitchen
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={4}
                    maxLength={500}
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

            {/* 2. Contact Details */}
            <section>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <Phone size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Contact information
                  </h2>
                  <p className="text-xs text-gray-500">
                    How customers and our team can reach you
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Mobile Number"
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

            {/* 3. Kitchen Location */}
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
                    label="Full Address"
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

                {/* Delivery Locations */}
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
                    placeholder="Enter areas where you provide delivery. Example: Vijay Nagar, Scheme 54, Palasia"
                    className={`${inputClass} resize-none`}
                  />

                  <p className="text-xs text-gray-400">
                    Enter multiple delivery areas separated by commas.
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-gray-100" />

            {/* 4. Operating Hours */}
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

            {/* 5. Licence Image Upload */}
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
                    Upload your FSSAI licence or another accepted food safety document.
                  </p>
                </div>
              </div>

              <ImageUpload
                title="FSSAI / Other Licence Image"
                description="Upload a clear photograph of your food safety licence. PNG, JPG or JPEG, maximum 5 MB."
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

            {/* 6. Kitchen Image Upload */}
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
                description="Upload a clear photograph of your kitchen or food preparation area. PNG, JPG or JPEG, maximum 5 MB."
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

            {/* Submit */}
            <div className="flex flex-col gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-gray-500">
                Your kitchen details and documents will be reviewed by the
                TiffinBox admin before activation.
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Please wait..." : "Submit for Approval"}
                <ArrowRight size={17} />
              </button>
            </div>

          </form>

          {/* Sidebar */}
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
