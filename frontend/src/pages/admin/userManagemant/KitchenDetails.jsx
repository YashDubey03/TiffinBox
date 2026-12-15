
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Store,
  MapPin,
  Phone,
  Mail,
  CalendarDays,
  Star,
  ShoppingBag,
  IndianRupee,
  Users,
  CheckCircle,
  XCircle,
  Ban,
  Clock,
  Utensils,
  FileText,
  User,
  ShieldCheck,
} from "lucide-react";

const initialKitchens = [
  {
    id: "KIT001",
    name: "Homely Kitchen",
    owner: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    city: "Indore",
    address: "Vijay Nagar, Indore, Madhya Pradesh",
    category: "North Indian, Homemade Meals",
    status: "Active",
    rating: 4.8,
    orders: 1250,
    revenue: 125000,
    customers: 320,
    joined: "12 Aug 2026",
    description:
      "Homely Kitchen provides fresh, hygienic and homemade meals prepared with quality ingredients.",
    openingTime: "09:00 AM",
    closingTime: "10:00 PM",
    deliveryRadius: "5 km",
    foodItems: 24,
    image: "",
  },
  {
    id: "KIT002",
    name: "Healthy Tiffins",
    owner: "Priya Verma",
    email: "priya@example.com",
    phone: "+91 9876543211",
    city: "Bhopal",
    address: "MP Nagar, Bhopal, Madhya Pradesh",
    category: "Healthy Meals, Diet Food",
    status: "Pending",
    rating: 4.5,
    orders: 450,
    revenue: 45000,
    customers: 120,
    joined: "20 Sep 2026",
    description:
      "Healthy Tiffins offers balanced meals and nutritious food for everyday customers.",
    openingTime: "08:00 AM",
    closingTime: "09:00 PM",
    deliveryRadius: "4 km",
    foodItems: 18,
    image: "",
  },
  {
    id: "KIT003",
    name: "Daily Dabba",
    owner: "Amit Patel",
    email: "amit@example.com",
    phone: "+91 9876543212",
    city: "Indore",
    address: "Palasia, Indore, Madhya Pradesh",
    category: "Gujarati, North Indian",
    status: "Active",
    rating: 4.6,
    orders: 890,
    revenue: 89000,
    customers: 240,
    joined: "05 Oct 2026",
    description:
      "Daily Dabba serves affordable daily meals and monthly tiffin subscriptions.",
    openingTime: "07:00 AM",
    closingTime: "09:30 PM",
    deliveryRadius: "6 km",
    foodItems: 20,
    image: "",
  },
  {
    id: "KIT004",
    name: "Spice Junction",
    owner: "Neha Singh",
    email: "neha@example.com",
    phone: "+91 9876543213",
    city: "Gwalior",
    address: "City Centre, Gwalior, Madhya Pradesh",
    category: "Indian, Chinese",
    status: "Blocked",
    rating: 3.9,
    orders: 310,
    revenue: 28000,
    customers: 85,
    joined: "15 Oct 2026",
    description:
      "Spice Junction offers a variety of Indian and Chinese meal options.",
    openingTime: "10:00 AM",
    closingTime: "10:00 PM",
    deliveryRadius: "3 km",
    foodItems: 15,
    image: "",
  },
  {
    id: "KIT005",
    name: "Fresh Meal Box",
    owner: "Karan Mehta",
    email: "karan@example.com",
    phone: "+91 9876543214",
    city: "Indore",
    address: "Rau, Indore, Madhya Pradesh",
    category: "Healthy Meals, Homemade Food",
    status: "Pending",
    rating: 0,
    orders: 0,
    revenue: 0,
    customers: 0,
    joined: "02 Dec 2026",
    description:
      "Fresh Meal Box focuses on fresh, hygienic and affordable meal boxes.",
    openingTime: "09:00 AM",
    closingTime: "09:00 PM",
    deliveryRadius: "5 km",
    foodItems: 12,
    image: "",
  },
  {
    id: "KIT006",
    name: "Maa Ki Rasoi",
    owner: "Pooja Jain",
    email: "pooja@example.com",
    phone: "+91 9876543215",
    city: "Ujjain",
    address: "Freeganj, Ujjain, Madhya Pradesh",
    category: "Homemade Food, Vegetarian",
    status: "Active",
    rating: 4.9,
    orders: 1560,
    revenue: 156000,
    customers: 410,
    joined: "18 Aug 2026",
    description:
      "Maa Ki Rasoi serves traditional homemade vegetarian meals with a homely taste.",
    openingTime: "08:00 AM",
    closingTime: "10:00 PM",
    deliveryRadius: "7 km",
    foodItems: 28,
    image: "",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Blocked: "bg-red-100 text-red-700",
  Rejected: "bg-gray-100 text-gray-700",
};

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-green-50 p-2 text-green-700">
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className={`mb-3 inline-flex rounded-lg p-3 ${color}`}>
        <Icon size={21} />
      </div>
      <p className="text-sm text-gray-500">{label}</p>
      <h3 className="mt-1 text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  );
}

export default function KitchenDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [kitchens, setKitchens] = useState(initialKitchens);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const kitchen = useMemo(
    () => kitchens.find((item) => String(item.id) === String(id)),
    [kitchens, id]
  );

  const updateStatus = (newStatus) => {
    setKitchens((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleApprove = () => {
    updateStatus("Active");
  };

  const handleBlock = () => {
    if (window.confirm("Are you sure you want to block this kitchen?")) {
      updateStatus("Blocked");
    }
  };

  const handleUnblock = () => {
    updateStatus("Active");
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert("Please enter a rejection reason.");
      return;
    }

    updateStatus("Rejected");
    setShowRejectModal(false);
    setRejectReason("");
  };

  if (!kitchen) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="rounded-full bg-red-50 p-5 text-red-500">
          <Store size={35} />
        </div>
        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Kitchen Not Found
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          No kitchen was found with ID: {id}
        </p>
        <button
          onClick={() => navigate("/admin/owners")}
          className="mt-5 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800"
        >
          Back to Kitchens
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      {/* Header */}
      <div className="mb-6">
        <Link
          to="/admin/owners"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
        >
          <ArrowLeft size={17} />
          Back to Kitchens
        </Link>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
                {kitchen.name}
              </h1>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyles[kitchen.status] || statusStyles.Rejected
                }`}
              >
                {kitchen.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Kitchen ID: {kitchen.id} · Registered on {kitchen.joined}
            </p>
          </div>

          {/* Admin Actions */}
          <div className="flex flex-wrap gap-2">
            {kitchen.status === "Pending" && (
              <>
                <button
                  onClick={handleApprove}
                  className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-800"
                >
                  <CheckCircle size={17} />
                  Approve Kitchen
                </button>
                <button
                  onClick={() => setShowRejectModal(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  <XCircle size={17} />
                  Reject
                </button>
              </>
            )}

            {kitchen.status === "Active" && (
              <button
                onClick={handleBlock}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <Ban size={17} />
                Block Kitchen
              </button>
            )}

            {kitchen.status === "Blocked" && (
              <button
                onClick={handleUnblock}
                className="inline-flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-800"
              >
                <CheckCircle size={17} />
                Unblock Kitchen
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Kitchen overview */}
      <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-1">
          <div className="flex h-32 items-center justify-center rounded-xl bg-green-50 text-green-700">
            <Store size={55} strokeWidth={1.4} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-gray-900">
            {kitchen.name}
          </h2>
          <p className="mt-1 text-sm text-gray-500">{kitchen.category}</p>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={17} className="text-green-700" />
            {kitchen.city}
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
            <Star size={17} className="fill-amber-400 text-amber-400" />
            {kitchen.rating ? `${kitchen.rating} Rating` : "No ratings yet"}
          </div>

          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              About Kitchen
            </p>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              {kitchen.description}
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
          <StatCard
            icon={ShoppingBag}
            label="Total Orders"
            value={kitchen.orders.toLocaleString("en-IN")}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            icon={IndianRupee}
            label="Total Revenue"
            value={formatCurrency(kitchen.revenue)}
            color="bg-green-50 text-green-700"
          />
          <StatCard
            icon={Users}
            label="Total Customers"
            value={kitchen.customers.toLocaleString("en-IN")}
            color="bg-purple-50 text-purple-600"
          />
          <StatCard
            icon={Utensils}
            label="Food Items"
            value={kitchen.foodItems}
            color="bg-orange-50 text-orange-600"
          />
        </div>
      </div>

      {/* Details sections */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Owner Information */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="rounded-lg bg-green-50 p-2.5 text-green-700">
              <User size={21} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Owner Information</h2>
              <p className="text-xs text-gray-500">
                Registered kitchen owner details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <InfoItem icon={User} label="Owner Name" value={kitchen.owner} />
            <InfoItem icon={Mail} label="Email Address" value={kitchen.email} />
            <InfoItem icon={Phone} label="Phone Number" value={kitchen.phone} />
            <InfoItem
              icon={CalendarDays}
              label="Registration Date"
              value={kitchen.joined}
            />
          </div>
        </section>

        {/* Kitchen Information */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="rounded-lg bg-green-50 p-2.5 text-green-700">
              <Store size={21} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Kitchen Information</h2>
              <p className="text-xs text-gray-500">
                Business and operational details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <InfoItem
              icon={MapPin}
              label="Full Address"
              value={kitchen.address}
            />
            <InfoItem
              icon={Utensils}
              label="Food Categories"
              value={kitchen.category}
            />
            <InfoItem
              icon={Clock}
              label="Opening Time"
              value={kitchen.openingTime}
            />
            <InfoItem
              icon={Clock}
              label="Closing Time"
              value={kitchen.closingTime}
            />
            <InfoItem
              icon={MapPin}
              label="Delivery Radius"
              value={kitchen.deliveryRadius}
            />
            <InfoItem
              icon={ShieldCheck}
              label="Verification Status"
              value={kitchen.status}
            />
          </div>
        </section>
      </div>

      {/* Admin information */}
      <section className="mt-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
            <FileText size={21} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Admin Overview</h2>
            <p className="text-xs text-gray-500">
              Current platform status for this kitchen
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-xs text-gray-500">Kitchen ID</p>
            <p className="mt-1 font-semibold text-gray-900">{kitchen.id}</p>
          </div>
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-xs text-gray-500">Current Status</p>
            <p className="mt-1 font-semibold text-gray-900">
              {kitchen.status}
            </p>
          </div>
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-xs text-gray-500">Registered On</p>
            <p className="mt-1 font-semibold text-gray-900">
              {kitchen.joined}
            </p>
          </div>
        </div>
      </section>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-full bg-red-50 p-3 text-red-600">
                <XCircle size={23} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Reject Kitchen
                </h3>
                <p className="text-sm text-gray-500">{kitchen.name}</p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-medium text-gray-700">
              Rejection Reason
            </label>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={4}
              placeholder="Enter the reason for rejecting this kitchen..."
              className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason("");
                }}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
