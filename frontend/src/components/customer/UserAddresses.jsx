
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Home,
  BriefcaseBusiness,
  Plus,
  Edit3,
  Trash2,
  Star,
  ArrowLeft,
  X,
  Save,
  Phone,
  User,
  CheckCircle2,
  MapPinned,
} from "lucide-react";

const STORAGE_KEY = "tiffinbox_addresses";

const initialAddresses = [
  {
    id: 1,
    type: "Home",
    name: "Yash Dubey",
    phone: "",
    house: "",
    area: "",
    landmark: "",
    city: "",
    state: "Madhya Pradesh",
    pincode: "",
    isDefault: true,
  },
];

const emptyAddress = {
  type: "Home",
  name: "",
  phone: "",
  house: "",
  area: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  isDefault: false,
};

export default function UserAddresses() {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyAddress);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      try {
        setAddresses(JSON.parse(saved));
      } catch {
        setAddresses(initialAddresses);
      }
    } else {
      setAddresses(initialAddresses);
    }
  }, []);

  const saveAddresses = (updatedAddresses) => {
    setAddresses(updatedAddresses);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAddresses));
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyAddress);
    setShowForm(true);
    setMessage("");
  };

  const openEditForm = (address) => {
    setEditingId(address.id);
    setFormData({ ...address });
    setShowForm(true);
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const requiredFields = [
      "name",
      "phone",
      "house",
      "area",
      "city",
      "state",
      "pincode",
    ];

    const missingField = requiredFields.some(
      (field) => !String(formData[field] || "").trim()
    );

    if (missingField) {
      setMessage("Please fill in all required fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setMessage("Enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(formData.pincode)) {
      setMessage("Enter a valid 6-digit PIN code.");
      return;
    }

    let updatedAddresses;

    if (editingId !== null) {
      updatedAddresses = addresses.map((address) =>
        address.id === editingId
          ? { ...formData, id: editingId }
          : address
      );
    } else {
      updatedAddresses = [
        ...addresses,
        { ...formData, id: Date.now() },
      ];
    }

    if (formData.isDefault || updatedAddresses.length === 1) {
      updatedAddresses = updatedAddresses.map((address) => ({
        ...address,
        isDefault: address.id === (editingId ?? updatedAddresses.at(-1).id),
      }));
    }

    saveAddresses(updatedAddresses);
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyAddress);
    setMessage(
      editingId !== null
        ? "Address updated successfully."
        : "New address added successfully."
    );
  };

  const deleteAddress = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    let updated = addresses.filter((address) => address.id !== id);

    if (addresses.find((address) => address.id === id)?.isDefault) {
      updated = updated.map((address, index) => ({
        ...address,
        isDefault: index === 0,
      }));
    }

    saveAddresses(updated);
    setMessage("Address deleted successfully.");
  };

  const setDefault = (id) => {
    const updated = addresses.map((address) => ({
      ...address,
      isDefault: address.id === id,
    }));

    saveAddresses(updated);
    setMessage("Default address updated.");
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const getAddressIcon = (type) => {
    if (type === "Work") return BriefcaseBusiness;
    if (type === "Other") return MapPin;
    return Home;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      {/* <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/user/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-xl text-white">
              🍱
            </div>
            <span className="text-xl font-bold text-gray-900">
              Tiffin<span className="text-green-600">Box</span>
            </span>
          </Link>

          <Link
            to="/user/profile"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600"
          >
            <ArrowLeft size={17} />
            Back to Profile
          </Link>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-green-600">
              My Account / Addresses
            </p>
            <h1 className="text-3xl font-bold text-gray-900">
              My Addresses
            </h1>
            <p className="mt-2 text-gray-500">
              Manage your saved delivery locations.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            <Plus size={18} />
            Add New Address
          </button>
        </div>

        {message && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            <CheckCircle2 size={18} />
            {message}
          </div>
        )}

        {/* Address form */}
        {showForm && (
          <section className="mb-8 rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingId !== null ? "Edit Address" : "Add New Address"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter your complete delivery details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  Address Type
                </label>

                <div className="flex flex-wrap gap-3">
                  {[
                    { value: "Home", icon: Home },
                    { value: "Work", icon: BriefcaseBusiness },
                    { value: "Other", icon: MapPin },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            type: item.value,
                          }))
                        }
                        className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                          formData.type === item.value
                            ? "border-green-600 bg-green-50 text-green-700"
                            : "border-gray-200 text-gray-600 hover:border-green-300"
                        }`}
                      >
                        <Icon size={17} />
                        {item.value}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Recipient Name *
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Mobile Number *
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    House / Flat / Building *
                  </label>
                  <input
                    name="house"
                    value={formData.house}
                    onChange={handleChange}
                    placeholder="House or flat number"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Street / Area *
                  </label>
                  <input
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    placeholder="Street, area or locality"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Landmark
                  </label>
                  <input
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark (optional)"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    City *
                  </label>
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    State *
                  </label>
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    PIN Code *
                  </label>
                  <input
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit PIN code"
                    maxLength={6}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={formData.isDefault}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      isDefault: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-green-600"
                />
                Set as my default delivery address
              </label>

              <div className="mt-7 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <Save size={17} />
                  {editingId !== null ? "Update Address" : "Save Address"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Address cards */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Saved Addresses
            </h2>
            <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700">
              {addresses.length} Saved
            </span>
          </div>

          {addresses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <MapPinned size={30} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">
                No addresses saved yet
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Add your home or work address to make checkout faster.
              </p>
              <button
                onClick={openAddForm}
                className="mt-6 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Add Your First Address
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {addresses.map((address) => {
                const Icon = getAddressIcon(address.type);

                return (
                  <article
                    key={address.id}
                    className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md"
                  >
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-green-600">
                          <Icon size={22} />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {address.type}
                          </h3>
                          <p className="text-xs text-gray-500">
                            {address.name}
                          </p>
                        </div>
                      </div>

                      {address.isDefault && (
                        <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                          <Star size={13} fill="currentColor" />
                          Default
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      <p className="flex items-start gap-2">
                        <MapPin
                          size={16}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                        <span>
                          {address.house}, {address.area}
                          {address.landmark && `, Near ${address.landmark}`}
                          , {address.city}, {address.state} - {address.pincode}
                        </span>
                      </p>

                      <p className="flex items-center gap-2">
                        <User size={16} className="text-green-600" />
                        {address.name}
                      </p>

                      <p className="flex items-center gap-2">
                        <Phone size={16} className="text-green-600" />
                        {address.phone}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                      <div className="flex gap-4">
                        <button
                          onClick={() => openEditForm(address)}
                          className="flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
                        >
                          <Edit3 size={15} />
                          Edit
                        </button>

                        <button
                          onClick={() => deleteAddress(address.id)}
                          className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>

                      {!address.isDefault && (
                        <button
                          onClick={() => setDefault(address.id)}
                          className="text-xs font-semibold text-gray-500 hover:text-green-700"
                        >
                          Set as Default
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <div className="mt-8 rounded-2xl border border-green-100 bg-green-50 p-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 text-green-700" size={21} />
            <div>
              <h3 className="font-semibold text-green-900">
                Delivery address tip
              </h3>
              <p className="mt-1 text-sm text-green-800">
                Add a nearby landmark and correct PIN code so your delivery
                partner can find your location more easily.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
