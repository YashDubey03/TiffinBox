
import { useMemo, useState } from "react";
import {
  Tag,
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  X,
  CheckCircle,
  Clock,
  TicketPercent,
  IndianRupee,
  Users,
  CalendarDays,
  Copy,
  Download,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  Gift,
} from "lucide-react";

const initialCoupons = [
  {
    id: "CPN001",
    code: "WELCOME50",
    title: "Welcome Offer",
    description: "Get ₹50 off on your first order.",
    discountType: "Flat",
    discountValue: 50,
    minOrder: 199,
    maxDiscount: 50,
    usageLimit: 500,
    usedCount: 124,
    perUserLimit: 1,
    startDate: "2026-12-01",
    expiryDate: "2026-12-31",
    status: "Active",
    applicableTo: "All Customers",
  },
  {
    id: "CPN002",
    code: "TIFFIN20",
    title: "20% Off Special",
    description: "Get 20% discount on eligible orders.",
    discountType: "Percentage",
    discountValue: 20,
    minOrder: 299,
    maxDiscount: 100,
    usageLimit: 300,
    usedCount: 87,
    perUserLimit: 2,
    startDate: "2026-12-05",
    expiryDate: "2026-12-25",
    status: "Active",
    applicableTo: "All Customers",
  },
  {
    id: "CPN003",
    code: "HEALTHY100",
    title: "Healthy Meal Discount",
    description: "Flat ₹100 off on healthy meal orders.",
    discountType: "Flat",
    discountValue: 100,
    minOrder: 499,
    maxDiscount: 100,
    usageLimit: 200,
    usedCount: 200,
    perUserLimit: 1,
    startDate: "2026-11-01",
    expiryDate: "2026-12-10",
    status: "Expired",
    applicableTo: "Selected Kitchens",
  },
  {
    id: "CPN004",
    code: "FIRSTORDER",
    title: "First Order Discount",
    description: "Get 15% off on your first order.",
    discountType: "Percentage",
    discountValue: 15,
    minOrder: 149,
    maxDiscount: 75,
    usageLimit: 1000,
    usedCount: 340,
    perUserLimit: 1,
    startDate: "2026-12-10",
    expiryDate: "2027-01-31",
    status: "Active",
    applicableTo: "New Customers",
  },
  {
    id: "CPN005",
    code: "FAMILY150",
    title: "Family Meal Offer",
    description: "Flat ₹150 off on family meal orders.",
    discountType: "Flat",
    discountValue: 150,
    minOrder: 799,
    maxDiscount: 150,
    usageLimit: 150,
    usedCount: 42,
    perUserLimit: 1,
    startDate: "2026-12-12",
    expiryDate: "2027-01-15",
    status: "Inactive",
    applicableTo: "All Customers",
  },
  {
    id: "CPN006",
    code: "LUNCH15",
    title: "Lunch Time Offer",
    description: "Get 15% off on lunch orders.",
    discountType: "Percentage",
    discountValue: 15,
    minOrder: 199,
    maxDiscount: 80,
    usageLimit: 400,
    usedCount: 165,
    perUserLimit: 3,
    startDate: "2026-12-01",
    expiryDate: "2026-12-20",
    status: "Active",
    applicableTo: "All Customers",
  },
];

const emptyForm = {
  code: "",
  title: "",
  description: "",
  discountType: "Percentage",
  discountValue: "",
  minOrder: "",
  maxDiscount: "",
  usageLimit: "",
  perUserLimit: "1",
  startDate: "2026-12-15",
  expiryDate: "2027-01-15",
  applicableTo: "All Customers",
};

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-gray-100 text-gray-600",
  Expired: "bg-red-100 text-red-700",
  Scheduled: "bg-blue-100 text-blue-700",
};

const StatusBadge = ({ status }) => (
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      statusStyles[status] || "bg-gray-100 text-gray-600"
    }`}
  >
    {status}
  </span>
);

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function OffersCoupons() {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("All");
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [page, setPage] = useState(1);
  const [toast, setToast] = useState("");

  const pageSize = 6;

  const stats = useMemo(() => {
    const total = coupons.length;
    const active = coupons.filter((c) => c.status === "Active").length;
    const inactive = coupons.filter((c) => c.status === "Inactive").length;
    const expired = coupons.filter((c) => c.status === "Expired").length;
    const totalUsage = coupons.reduce((sum, c) => sum + c.usedCount, 0);

    return { total, active, inactive, expired, totalUsage };
  }, [coupons]);

  const filteredCoupons = useMemo(() => {
    return coupons.filter((coupon) => {
      const query = search.toLowerCase();

      const matchesSearch = [
        coupon.code,
        coupon.title,
        coupon.description,
        coupon.id,
      ].some((value) => value.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "All" || coupon.status === statusFilter;

      const matchesType =
        typeFilter === "All" || coupon.discountType === typeFilter;

      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Active" && coupon.status === "Active") ||
        (activeTab === "Inactive" && coupon.status === "Inactive") ||
        (activeTab === "Expired" && coupon.status === "Expired");

      return matchesSearch && matchesStatus && matchesType && matchesTab;
    });
  }, [coupons, search, statusFilter, typeFilter, activeTab]);

  const totalPages = Math.max(1, Math.ceil(filteredCoupons.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedCoupons = filteredCoupons.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  };

  const getCouponStatus = (coupon) => {
    if (coupon.status === "Inactive") return "Inactive";

    const today = new Date().toISOString().slice(0, 10);

    if (coupon.expiryDate < today) return "Expired";
    if (coupon.startDate > today) return "Scheduled";

    return coupon.status;
  };

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      startDate: new Date().toISOString().slice(0, 10),
    });
    setShowForm(true);
  };

  const openEditForm = (coupon) => {
    setEditingId(coupon.id);
    setForm({
      code: coupon.code,
      title: coupon.title,
      description: coupon.description,
      discountType: coupon.discountType,
      discountValue: String(coupon.discountValue),
      minOrder: String(coupon.minOrder),
      maxDiscount: String(coupon.maxDiscount),
      usageLimit: String(coupon.usageLimit),
      perUserLimit: String(coupon.perUserLimit),
      startDate: coupon.startDate,
      expiryDate: coupon.expiryDate,
      applicableTo: coupon.applicableTo,
    });
    setSelectedCoupon(null);
    setShowForm(true);
  };

  const saveCoupon = (e) => {
    e.preventDefault();

    const normalizedCode = form.code.trim().toUpperCase();

    if (!/^[A-Z0-9_-]{3,20}$/.test(normalizedCode)) {
      showToast("Use 3–20 letters, numbers, hyphens or underscores.");
      return;
    }

    const duplicate = coupons.some(
      (coupon) =>
        coupon.code.toUpperCase() === normalizedCode &&
        coupon.id !== editingId
    );

    if (duplicate) {
      showToast("This coupon code already exists.");
      return;
    }

    if (
      !form.title.trim() ||
      !form.discountValue ||
      !form.minOrder ||
      !form.usageLimit
    ) {
      showToast("Please fill in all required fields.");
      return;
    }

    const discountValue = Number(form.discountValue);
    const minOrder = Number(form.minOrder);
    const maxDiscount = Number(form.maxDiscount || form.discountValue);
    const usageLimit = Number(form.usageLimit);
    const perUserLimit = Number(form.perUserLimit);

    if (
      discountValue <= 0 ||
      minOrder < 0 ||
      maxDiscount <= 0 ||
      usageLimit <= 0 ||
      perUserLimit <= 0
    ) {
      showToast("Enter valid positive discount and usage values.");
      return;
    }

    if (form.discountType === "Percentage" && discountValue > 100) {
      showToast("Percentage discount cannot exceed 100%.");
      return;
    }

    if (form.expiryDate < form.startDate) {
      showToast("Expiry date must be after the start date.");
      return;
    }

    if (editingId) {
      setCoupons((prev) =>
        prev.map((coupon) =>
          coupon.id === editingId
            ? {
                ...coupon,
                ...form,
                code: normalizedCode,
                discountValue,
                minOrder,
                maxDiscount,
                usageLimit,
                perUserLimit,
                usedCount: coupon.usedCount,
              }
            : coupon
        )
      );

      showToast("Coupon updated successfully.");
    } else {
      const newCoupon = {
        id: `CPN${String(Date.now()).slice(-6)}`,
        ...form,
        code: normalizedCode,
        discountValue,
        minOrder,
        maxDiscount,
        usageLimit,
        perUserLimit,
        usedCount: 0,
        status: "Active",
      };

      setCoupons((prev) => [newCoupon, ...prev]);
      showToast("Coupon created successfully.");
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setPage(1);
  };

  const toggleCoupon = (coupon) => {
    const nextStatus = coupon.status === "Active" ? "Inactive" : "Active";

    setCoupons((prev) =>
      prev.map((item) =>
        item.id === coupon.id ? { ...item, status: nextStatus } : item
      )
    );

    if (selectedCoupon?.id === coupon.id) {
      setSelectedCoupon((prev) => ({ ...prev, status: nextStatus }));
    }

    showToast(`Coupon ${nextStatus.toLowerCase()}.`);
  };

  const deleteCoupon = (coupon) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete coupon ${coupon.code}?`
    );

    if (!confirmed) return;

    setCoupons((prev) => prev.filter((item) => item.id !== coupon.id));
    setSelectedCoupon(null);
    showToast("Coupon deleted successfully.");
  };

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      showToast(`${code} copied to clipboard.`);
    } catch {
      showToast("Clipboard access is unavailable in this browser.");
    }
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setActiveTab("All");
    setPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Coupon ID",
      "Code",
      "Title",
      "Discount Type",
      "Discount Value",
      "Minimum Order",
      "Maximum Discount",
      "Usage Limit",
      "Used Count",
      "Per User Limit",
      "Start Date",
      "Expiry Date",
      "Status",
      "Applicable To",
    ];

    const rows = filteredCoupons.map((c) => [
      c.id,
      c.code,
      c.title,
      c.discountType,
      c.discountValue,
      c.minOrder,
      c.maxDiscount,
      c.usageLimit,
      c.usedCount,
      c.perUserLimit,
      c.startDate,
      c.expiryDate,
      getCouponStatus(c),
      c.applicableTo,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tiffinbox-offers-coupons.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const tabs = ["All", "Active", "Inactive", "Expired"];

  const statCards = [
    {
      label: "Total Coupons",
      value: stats.total,
      icon: TicketPercent,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Active Coupons",
      value: stats.active,
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Inactive Coupons",
      value: stats.inactive,
      icon: Clock,
      color: "bg-gray-100 text-gray-600",
    },
    {
      label: "Expired Coupons",
      value: stats.expired,
      icon: CalendarDays,
      color: "bg-red-50 text-red-600",
    },
    {
      label: "Total Redemptions",
      value: stats.totalUsage,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm text-gray-500">
              <span>Admin</span>
              <span>/</span>
              <span className="text-green-700">Offers & Coupons</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Offers & Coupons
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Create promotional campaigns and manage discount coupons.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportCSV}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              <Download size={17} />
              Export
            </button>

            <button
              onClick={openCreateForm}
              className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
            >
              <Plus size={18} />
              Create Coupon
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900">
                      {item.value.toLocaleString("en-IN")}
                    </h2>
                  </div>
                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Promotional banner */}
        <div className="flex flex-col justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-green-700 to-emerald-500 p-6 text-white sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Gift size={22} />
              <span className="text-sm font-semibold text-green-100">
                TiffinBox Promotions
              </span>
            </div>
            <h2 className="mt-2 text-xl font-bold">
              Grow customer engagement with offers
            </h2>
            <p className="mt-1 max-w-xl text-sm text-green-50">
              Create discounts for new customers, subscriptions and special
              meal campaigns.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3">
            <TrendingUp size={22} />
            <div>
              <p className="text-xs text-green-100">Total redemptions</p>
              <p className="text-xl font-bold">
                {stats.totalUsage.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const count =
              tab === "All"
                ? coupons.length
                : coupons.filter((c) => getCouponStatus(c) === tab).length;

            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setPage(1);
                }}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === tab
                    ? "bg-green-600 text-white shadow-sm"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab}
                <span className="ml-2 text-xs opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="font-bold text-gray-900">Manage Coupons</h2>

            <button
              onClick={resetFilters}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
            >
              <RefreshCw size={15} />
              Reset filters
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search coupon code or title..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Expired">Expired</option>
              <option value="Scheduled">Scheduled</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
            >
              <option value="All">All Discount Types</option>
              <option value="Flat">Flat Discount</option>
              <option value="Percentage">Percentage Discount</option>
            </select>
          </div>
        </div>

        {/* Coupons table */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">Coupon Records</h2>
              <p className="mt-1 text-xs text-gray-500">
                {filteredCoupons.length} coupons found
              </p>
            </div>
            <div className="rounded-lg bg-green-50 p-2 text-green-700">
              <Tag size={19} />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Coupon</th>
                  <th className="px-5 py-4 font-semibold">Discount</th>
                  <th className="px-5 py-4 font-semibold">Min. Order</th>
                  <th className="px-5 py-4 font-semibold">Usage</th>
                  <th className="px-5 py-4 font-semibold">Validity</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedCoupons.map((coupon) => {
                  const status = getCouponStatus(coupon);
                  const usagePercentage =
                    coupon.usageLimit > 0
                      ? Math.min(
                          100,
                          (coupon.usedCount / coupon.usageLimit) * 100
                        )
                      : 0;

                  return (
                    <tr
                      key={coupon.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className="rounded-xl bg-green-50 p-2.5 text-green-700">
                            <TicketPercent size={19} />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {coupon.title}
                            </p>
                            <button
                              onClick={() => copyCode(coupon.code)}
                              className="mt-1 flex items-center gap-1 text-xs font-bold text-green-700 hover:text-green-800"
                            >
                              {coupon.code}
                              <Copy size={12} />
                            </button>
                            <p className="mt-1 text-xs text-gray-400">
                              {coupon.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">
                          {coupon.discountType === "Flat"
                            ? `₹${coupon.discountValue}`
                            : `${coupon.discountValue}%`}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Max ₹{coupon.maxDiscount}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-gray-700">
                        ₹{coupon.minOrder}
                      </td>

                      <td className="px-5 py-4">
                        <div className="w-32">
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="font-semibold text-gray-700">
                              {coupon.usedCount}
                            </span>
                            <span className="text-gray-400">
                              {coupon.usageLimit}
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-green-500"
                              style={{ width: `${usagePercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-xs text-gray-500">From</p>
                        <p className="text-sm font-medium text-gray-800">
                          {formatDate(coupon.startDate)}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">Until</p>
                        <p className="text-sm font-medium text-gray-800">
                          {formatDate(coupon.expiryDate)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={status} />
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => setSelectedCoupon(coupon)}
                            title="View coupon"
                            className="rounded-lg p-2 text-green-700 hover:bg-green-50"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => openEditForm(coupon)}
                            title="Edit coupon"
                            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => toggleCoupon(coupon)}
                            title={
                              coupon.status === "Active"
                                ? "Deactivate coupon"
                                : "Activate coupon"
                            }
                            className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                          >
                            {coupon.status === "Active" ? (
                              <ToggleRight size={19} />
                            ) : (
                              <ToggleLeft size={19} />
                            )}
                          </button>

                          <button
                            onClick={() => deleteCoupon(coupon)}
                            title="Delete coupon"
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {paginatedCoupons.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-5 py-14 text-center">
                      <TicketPercent
                        size={35}
                        className="mx-auto mb-3 text-gray-300"
                      />
                      <p className="font-semibold text-gray-700">
                        No coupons found
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Try changing your search or filters.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
            <p className="text-sm text-gray-500">
              Showing{" "}
              {filteredCoupons.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}{" "}
              to {Math.min(currentPage * pageSize, filteredCoupons.length)} of{" "}
              {filteredCoupons.length} coupons
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white">
                {currentPage} / {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setPage((prev) => Math.min(totalPages, prev + 1))
                }
                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Create / Edit Coupon Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={() => setShowForm(false)}
        >
          <div
            className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {editingId ? "Edit Coupon" : "Create New Coupon"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Configure the coupon discount and usage rules.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveCoupon}>
              <div className="max-h-[70vh] space-y-4 overflow-y-auto p-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Coupon Code *
                    </label>
                    <input
                      required
                      maxLength={20}
                      value={form.code}
                      onChange={(e) =>
                        updateForm("code", e.target.value.toUpperCase())
                      }
                      placeholder="e.g. SAVE20"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm uppercase outline-none focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Coupon Title *
                    </label>
                    <input
                      required
                      value={form.title}
                      onChange={(e) => updateForm("title", e.target.value)}
                      placeholder="e.g. Welcome Offer"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) =>
                      updateForm("description", e.target.value)
                    }
                    placeholder="Describe the coupon offer..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Discount Type *
                    </label>
                    <select
                      value={form.discountType}
                      onChange={(e) =>
                        updateForm("discountType", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    >
                      <option value="Percentage">Percentage</option>
                      <option value="Flat">Flat Amount</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Discount Value *
                    </label>
                    <input
                      required
                      type="number"
                      min="1"
                      max={
                        form.discountType === "Percentage" ? "100" : undefined
                      }
                      value={form.discountValue}
                      onChange={(e) =>
                        updateForm("discountValue", e.target.value)
                      }
                      placeholder={
                        form.discountType === "Percentage" ? "20" : "100"
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Minimum Order (₹) *
                    </label>
                    <input
                      required
                      type="number"
                      min="0"
                      value={form.minOrder}
                      onChange={(e) => updateForm("minOrder", e.target.value)}
                      placeholder="199"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Maximum Discount (₹) *
                    </label>
                    <input
                      required
                      type="number"
                      min="1"
                      value={form.maxDiscount}
                      onChange={(e) =>
                        updateForm("maxDiscount", e.target.value)
                      }
                      placeholder="100"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Total Usage Limit *
                    </label>
                    <input
                      required
                      type="number"
                      min="1"
                      value={form.usageLimit}
                      onChange={(e) =>
                        updateForm("usageLimit", e.target.value)
                      }
                      placeholder="500"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Per User Usage Limit
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={form.perUserLimit}
                      onChange={(e) =>
                        updateForm("perUserLimit", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Applicable To
                    </label>
                    <select
                      value={form.applicableTo}
                      onChange={(e) =>
                        updateForm("applicableTo", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    >
                      <option>All Customers</option>
                      <option>New Customers</option>
                      <option>Selected Kitchens</option>
                      <option>Subscription Customers</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Start Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={form.startDate}
                      onChange={(e) =>
                        updateForm("startDate", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Expiry Date *
                    </label>
                    <input
                      required
                      type="date"
                      min={form.startDate}
                      value={form.expiryDate}
                      onChange={(e) =>
                        updateForm("expiryDate", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 p-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  {editingId ? "Save Changes" : "Create Coupon"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupon Details Modal */}
      {selectedCoupon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onClick={() => setSelectedCoupon(null)}
        >
          <div
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Coupon Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedCoupon.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedCoupon(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-2xl bg-green-50 p-5 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700">
                  <TicketPercent size={25} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  {selectedCoupon.title}
                </h3>
                <button
                  onClick={() => copyCode(selectedCoupon.code)}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dashed border-green-400 bg-white px-5 py-2.5 font-bold tracking-wider text-green-700"
                >
                  {selectedCoupon.code}
                  <Copy size={15} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Status</span>
                <StatusBadge status={getCouponStatus(selectedCoupon)} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Discount</p>
                  <p className="mt-1 font-bold text-gray-900">
                    {selectedCoupon.discountType === "Flat"
                      ? `₹${selectedCoupon.discountValue}`
                      : `${selectedCoupon.discountValue}%`}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Maximum Discount</p>
                  <p className="mt-1 font-bold text-gray-900">
                    ₹{selectedCoupon.maxDiscount}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Minimum Order</p>
                  <p className="mt-1 font-bold text-gray-900">
                    ₹{selectedCoupon.minOrder}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-3">
                  <p className="text-xs text-gray-500">Per User Limit</p>
                  <p className="mt-1 font-bold text-gray-900">
                    {selectedCoupon.perUserLimit}
                  </p>
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-500">Coupon Usage</span>
                  <span className="font-semibold text-gray-800">
                    {selectedCoupon.usedCount} / {selectedCoupon.usageLimit}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-green-500"
                    style={{
                      width: `${Math.min(
                        100,
                        (selectedCoupon.usedCount /
                          selectedCoupon.usageLimit) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Start Date</span>
                  <span className="font-medium text-gray-800">
                    {formatDate(selectedCoupon.startDate)}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Expiry Date</span>
                  <span className="font-medium text-gray-800">
                    {formatDate(selectedCoupon.expiryDate)}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Applicable To</span>
                  <span className="text-right font-medium text-gray-800">
                    {selectedCoupon.applicableTo}
                  </span>
                </div>
              </div>

              <p className="rounded-xl bg-gray-50 p-3 text-sm text-gray-600">
                {selectedCoupon.description || "No description provided."}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => openEditForm(selectedCoupon)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={() => toggleCoupon(selectedCoupon)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  {selectedCoupon.status === "Active" ? (
                    <ToggleLeft size={17} />
                  ) : (
                    <ToggleRight size={17} />
                  )}
                  {selectedCoupon.status === "Active" ? "Deactivate" : "Activate"}
                </button>
              </div>

              <button
                onClick={() => deleteCoupon(selectedCoupon)}
                className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete Coupon
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-xl">
          <CheckCircle size={18} className="text-green-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
