
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Store,
  Users,
  Clock,
  CheckCircle2,
  Ban,
  Eye,
  Check,
  X,
  MapPin,
  Star,
  ShoppingBag,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCcw,
  Utensils,
} from "lucide-react";

const initialKitchens = [
  {
    id: "KIT001",
    name: "Homely Kitchen",
    owner: "Rahul Sharma",
    email: "rahul.kitchen@gmail.com",
    phone: "+91 98765 43210",
    city: "Indore",
    address: "Vijay Nagar, Indore",
    category: "North Indian",
    status: "Active",
    rating: 4.8,
    orders: 1250,
    revenue: 185000,
    joined: "12 Aug 2026",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=200",
  },
  {
    id: "KIT002",
    name: "Healthy Tiffins",
    owner: "Priya Verma",
    email: "priya.tiffins@gmail.com",
    phone: "+91 98765 12345",
    city: "Bhopal",
    address: "MP Nagar, Bhopal",
    category: "Healthy Food",
    status: "Pending",
    rating: 0,
    orders: 0,
    revenue: 0,
    joined: "20 Sep 2026",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=200",
  },
  {
    id: "KIT003",
    name: "Daily Dabba",
    owner: "Amit Patel",
    email: "amit.dabba@gmail.com",
    phone: "+91 91234 56789",
    city: "Indore",
    address: "Palasia, Indore",
    category: "Gujarati",
    status: "Active",
    rating: 4.5,
    orders: 890,
    revenue: 124500,
    joined: "05 Jul 2026",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200",
  },
  {
    id: "KIT004",
    name: "Spice Junction",
    owner: "Neha Singh",
    email: "neha.spice@gmail.com",
    phone: "+91 99887 76655",
    city: "Gwalior",
    address: "City Centre, Gwalior",
    category: "Multi Cuisine",
    status: "Blocked",
    rating: 3.9,
    orders: 320,
    revenue: 45000,
    joined: "15 Oct 2026",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200",
  },
  {
    id: "KIT005",
    name: "Fresh Meal Box",
    owner: "Karan Mehta",
    email: "karan.meals@gmail.com",
    phone: "+91 90000 11111",
    city: "Indore",
    address: "Bhawarkua, Indore",
    category: "Home Style",
    status: "Pending",
    rating: 0,
    orders: 0,
    revenue: 0,
    joined: "02 Dec 2026",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=200",
  },
  {
    id: "KIT006",
    name: "Maa Ki Rasoi",
    owner: "Pooja Jain",
    email: "pooja.rasoi@gmail.com",
    phone: "+91 91111 22222",
    city: "Ujjain",
    address: "Freeganj, Ujjain",
    category: "North Indian",
    status: "Active",
    rating: 4.7,
    orders: 670,
    revenue: 98500,
    joined: "10 Nov 2026",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=200",
  },
];

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Blocked: "bg-red-100 text-red-700",
  Rejected: "bg-gray-100 text-gray-600",
};

function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-lg p-2.5 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <h2 className="mt-4 text-2xl font-bold text-gray-900">{value}</h2>
      <p className="mt-1 text-xs text-gray-500">{description}</p>
    </div>
  );
}

export default function ManageOwners() {
  const navigate = useNavigate();

  const [kitchens, setKitchens] = useState(initialKitchens);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [cityFilter, setCityFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedKitchen, setSelectedKitchen] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [kitchenToReject, setKitchenToReject] = useState(null);

  const itemsPerPage = 5;

  const stats = useMemo(() => ({
    total: kitchens.length,
    active: kitchens.filter((k) => k.status === "Active").length,
    pending: kitchens.filter((k) => k.status === "Pending").length,
    blocked: kitchens.filter((k) => k.status === "Blocked").length,
  }), [kitchens]);

  const filteredKitchens = useMemo(() => {
    return kitchens.filter((kitchen) => {
      const matchesSearch =
        kitchen.name.toLowerCase().includes(search.toLowerCase()) ||
        kitchen.owner.toLowerCase().includes(search.toLowerCase()) ||
        kitchen.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || kitchen.status === statusFilter;

      const matchesCity =
        cityFilter === "All" || kitchen.city === cityFilter;

      return matchesSearch && matchesStatus && matchesCity;
    });
  }, [kitchens, search, statusFilter, cityFilter]);

  const totalPages = Math.ceil(filteredKitchens.length / itemsPerPage);

  const paginatedKitchens = filteredKitchens.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const updateStatus = (id, status) => {
    setKitchens((previous) =>
      previous.map((kitchen) =>
        kitchen.id === id ? { ...kitchen, status } : kitchen
      )
    );
    setSelectedKitchen(null);
  };

  const openRejectModal = (kitchen) => {
    setKitchenToReject(kitchen);
    setRejectReason("");
    setShowRejectModal(true);
  };

  const rejectKitchen = () => {
    if (!rejectReason.trim()) {
      window.alert("Please enter a rejection reason.");
      return;
    }

    updateStatus(kitchenToReject.id, "Rejected");
    setShowRejectModal(false);
    setKitchenToReject(null);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setCityFilter("All");
    setCurrentPage(1);
  };

  const formatCurrency = (amount) =>
    `₹${amount.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">

      {/* Page Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Manage Cloud Kitchens
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor, manage and control all registered cloud kitchens.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/owners/approvals")}
          className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
        >
          <Clock size={17} />
          Pending Approvals ({stats.pending})
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Kitchens"
          value={stats.total}
          icon={Store}
          color="bg-blue-50 text-blue-700"
          description="All registered kitchens"
        />
        <StatCard
          title="Active Kitchens"
          value={stats.active}
          icon={CheckCircle2}
          color="bg-green-50 text-green-700"
          description="Currently approved"
        />
        <StatCard
          title="Pending Approvals"
          value={stats.pending}
          icon={Clock}
          color="bg-yellow-50 text-yellow-700"
          description="Awaiting admin review"
        />
        <StatCard
          title="Blocked Kitchens"
          value={stats.blocked}
          icon={Ban}
          color="bg-red-50 text-red-700"
          description="Restricted kitchens"
        />
      </div>

      {/* Search and Filters */}
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-green-700" />
          <h3 className="font-semibold text-gray-800">Search & Filters</h3>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="relative md:col-span-2">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search kitchen, owner or ID..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Blocked">Blocked</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={cityFilter}
            onChange={(e) => {
              setCityFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Cities</option>
            {[...new Set(kitchens.map((k) => k.city))].map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
          >
            <RefreshCcw size={15} />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Kitchens Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-5">
          <div>
            <h3 className="font-bold text-gray-900">All Cloud Kitchens</h3>
            <p className="mt-1 text-xs text-gray-500">
              {filteredKitchens.length} kitchens found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4 font-semibold">Kitchen</th>
                <th className="px-5 py-4 font-semibold">Owner</th>
                <th className="px-5 py-4 font-semibold">Location</th>
                <th className="px-5 py-4 font-semibold">Performance</th>
                <th className="px-5 py-4 font-semibold">Revenue</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedKitchens.map((kitchen) => (
                <tr key={kitchen.id} className="transition hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={kitchen.image}
                        alt={kitchen.name}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          {kitchen.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {kitchen.id} • {kitchen.category}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {kitchen.owner}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {kitchen.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <MapPin size={15} className="text-gray-400" />
                      {kitchen.city}
                    </div>
                    <p className="mt-1 text-xs text-gray-400">
                      {kitchen.address}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 text-sm font-semibold text-gray-800">
                      <Star size={15} className="fill-yellow-400 text-yellow-400" />
                      {kitchen.rating || "N/A"}
                    </div>
                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                      <ShoppingBag size={13} />
                      {kitchen.orders} orders
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {formatCurrency(kitchen.revenue)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[kitchen.status]}`}>
                      {kitchen.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        title="View Kitchen"
                        onClick={() => navigate(`/admin/owners/${kitchen.id}`)}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      {kitchen.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            title="Approve Kitchen"
                            onClick={() => updateStatus(kitchen.id, "Active")}
                            className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                          >
                            <Check size={17} />
                          </button>

                          <button
                            type="button"
                            title="Reject Kitchen"
                            onClick={() => openRejectModal(kitchen)}
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          >
                            <X size={17} />
                          </button>
                        </>
                      )}

                      {kitchen.status === "Active" && (
                        <button
                          type="button"
                          title="Block Kitchen"
                          onClick={() => updateStatus(kitchen.id, "Blocked")}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Ban size={17} />
                        </button>
                      )}

                      {kitchen.status === "Blocked" && (
                        <button
                          type="button"
                          title="Unblock Kitchen"
                          onClick={() => updateStatus(kitchen.id, "Active")}
                          className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                        >
                          <CheckCircle2 size={17} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedKitchens.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <Store size={35} className="mx-auto text-gray-300" />
                    <p className="mt-3 font-medium text-gray-600">
                      No cloud kitchens found
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-5 py-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            {filteredKitchens.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
            {" "}to{" "}
            {Math.min(currentPage * itemsPerPage, filteredKitchens.length)}
            {" "}of {filteredKitchens.length} kitchens
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm font-medium text-gray-700">
              Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Kitchen Quick Details Modal */}
      {selectedKitchen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Kitchen Information
              </h2>
              <button
                type="button"
                onClick={() => setSelectedKitchen(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
            <p className="font-semibold">{selectedKitchen.name}</p>
            <p className="mt-1 text-sm text-gray-500">{selectedKitchen.owner}</p>
            <p className="mt-3 text-sm text-gray-600">{selectedKitchen.email}</p>
            <p className="mt-2 text-sm text-gray-600">{selectedKitchen.phone}</p>
            <p className="mt-2 text-sm text-gray-600">{selectedKitchen.address}</p>
            <button
              type="button"
              onClick={() => navigate(`/admin/owners/${selectedKitchen.id}`)}
              className="mt-6 w-full rounded-lg bg-green-700 px-4 py-3 text-sm font-semibold text-white hover:bg-green-800"
            >
              View Full Kitchen Profile
            </button>
          </div>
        </div>
      )}

      {/* Reject Confirmation Modal */}
      {showRejectModal && kitchenToReject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-gray-900">
              Reject Kitchen Application
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Rejecting {kitchenToReject.name}. Please provide a reason.
            </p>

            <textarea
              rows="4"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="mt-4 w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-green-600"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowRejectModal(false)}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={rejectKitchen}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Reject Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
