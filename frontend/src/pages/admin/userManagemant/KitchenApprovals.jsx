
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Store,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  MapPin,
  Phone,
  Mail,
  CalendarDays,
  FileText,
  X,
  Check,
  Filter,
  RefreshCcw,
} from "lucide-react";

const initialApplications = [
  {
    id: "APP001",
    kitchenName: "Healthy Tiffins",
    owner: "Priya Verma",
    email: "priya.tiffins@gmail.com",
    phone: "+91 98765 12345",
    city: "Bhopal",
    address: "MP Nagar, Bhopal, Madhya Pradesh",
    category: "Healthy Food",
    description: "Fresh and healthy homemade meals for everyday customers.",
    submitted: "12 Dec 2026",
    status: "Pending",
    documents: ["Owner ID Proof", "Kitchen License", "Address Proof"],
  },
  {
    id: "APP002",
    kitchenName: "Fresh Meal Box",
    owner: "Karan Mehta",
    email: "karan.meals@gmail.com",
    phone: "+91 90000 11111",
    city: "Indore",
    address: "Bhawarkua, Indore, Madhya Pradesh",
    category: "Home Style",
    description: "Affordable home-style meals and monthly tiffin services.",
    submitted: "13 Dec 2026",
    status: "Pending",
    documents: ["Owner ID Proof", "Kitchen License", "Address Proof"],
  },
  {
    id: "APP003",
    kitchenName: "Maa Ki Rasoi",
    owner: "Pooja Jain",
    email: "pooja.rasoi@gmail.com",
    phone: "+91 91111 22222",
    city: "Ujjain",
    address: "Freeganj, Ujjain, Madhya Pradesh",
    category: "North Indian",
    description: "Traditional North Indian homemade food.",
    submitted: "14 Dec 2026",
    status: "Pending",
    documents: ["Owner ID Proof", "Kitchen License"],
  },
  {
    id: "APP004",
    kitchenName: "Spice Corner",
    owner: "Rohit Sharma",
    email: "rohit.spice@gmail.com",
    phone: "+91 92222 33333",
    city: "Indore",
    address: "Vijay Nagar, Indore, Madhya Pradesh",
    category: "Multi Cuisine",
    description: "A variety of Indian meals and daily food options.",
    submitted: "10 Dec 2026",
    status: "Approved",
    documents: ["Owner ID Proof", "Kitchen License", "Address Proof"],
  },
  {
    id: "APP005",
    kitchenName: "Daily Meals Hub",
    owner: "Ankit Jain",
    email: "ankit.meals@gmail.com",
    phone: "+91 93333 44444",
    city: "Bhopal",
    address: "Arera Colony, Bhopal, Madhya Pradesh",
    category: "Home Style",
    description: "Daily lunch and dinner tiffin services.",
    submitted: "09 Dec 2026",
    status: "Rejected",
    rejectionReason: "Incomplete kitchen documentation.",
    documents: ["Owner ID Proof"],
  },
];

const statusStyle = {
  Pending: "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-lg p-2.5 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <h2 className="mt-4 text-2xl font-bold text-gray-900">{value}</h2>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
        <Icon size={17} />
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}

export default function KitchenApprovals() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [rejectApplication, setRejectApplication] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const stats = useMemo(() => ({
    total: applications.length,
    pending: applications.filter((a) => a.status === "Pending").length,
    approved: applications.filter((a) => a.status === "Approved").length,
    rejected: applications.filter((a) => a.status === "Rejected").length,
  }), [applications]);

  const filteredApplications = applications.filter((application) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      application.kitchenName.toLowerCase().includes(searchText) ||
      application.owner.toLowerCase().includes(searchText) ||
      application.id.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || application.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const updateApplication = (id, status, reason = "") => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? {
              ...application,
              status,
              rejectionReason: reason,
            }
          : application
      )
    );

    setSelectedApplication(null);
    setRejectApplication(null);
    setRejectionReason("");
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      window.alert("Please enter a rejection reason.");
      return;
    }

    updateApplication(
      rejectApplication.id,
      "Rejected",
      rejectionReason.trim()
    );
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">

      {/* Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate("/admin/owners")}
            className="mb-3 text-sm font-medium text-gray-500 hover:text-green-700"
          >
            ← Back to Cloud Kitchens
          </button>

          <h1 className="text-2xl font-bold text-gray-900">
            Kitchen Approval Requests
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review and manage cloud kitchen registration applications.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-yellow-50 px-4 py-3 text-sm font-semibold text-yellow-700">
          <Clock size={18} />
          {stats.pending} Awaiting Review
        </div>
      </div>

      {/* Stats */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={stats.total}
          icon={Store}
          color="bg-blue-50 text-blue-700"
        />
        <StatCard
          title="Pending Review"
          value={stats.pending}
          icon={Clock}
          color="bg-yellow-50 text-yellow-700"
        />
        <StatCard
          title="Approved"
          value={stats.approved}
          icon={CheckCircle2}
          color="bg-green-50 text-green-700"
        />
        <StatCard
          title="Rejected"
          value={stats.rejected}
          icon={XCircle}
          color="bg-red-50 text-red-700"
        />
      </div>

      {/* Filters */}
      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-green-700" />
          <h3 className="font-semibold text-gray-800">Filter Applications</h3>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search kitchen, owner or application ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-600"
          >
            <option value="All">All Applications</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700"
          >
            <RefreshCcw size={15} />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Applications */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5">
          <h3 className="font-bold text-gray-900">All Applications</h3>
          <p className="mt-1 text-xs text-gray-500">
            {filteredApplications.length} applications found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase text-gray-500">
                <th className="px-5 py-4 font-semibold">Kitchen</th>
                <th className="px-5 py-4 font-semibold">Owner Details</th>
                <th className="px-5 py-4 font-semibold">Location</th>
                <th className="px-5 py-4 font-semibold">Submitted</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredApplications.map((application) => (
                <tr key={application.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {application.kitchenName}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {application.id} · {application.category}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {application.owner}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {application.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <MapPin size={15} />
                      {application.city}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {application.submitted}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle[application.status]}`}>
                      {application.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        title="View Application"
                        onClick={() => setSelectedApplication(application)}
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Eye size={17} />
                      </button>

                      {application.status === "Pending" && (
                        <>
                          <button
                            type="button"
                            title="Approve"
                            onClick={() => updateApplication(application.id, "Approved")}
                            className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                          >
                            <Check size={17} />
                          </button>

                          <button
                            type="button"
                            title="Reject"
                            onClick={() => {
                              setRejectApplication(application);
                              setRejectionReason("");
                            }}
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          >
                            <X size={17} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center">
                    <Store size={35} className="mx-auto text-gray-300" />
                    <p className="mt-3 font-medium text-gray-600">
                      No applications found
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
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-6 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Application Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Application ID: {selectedApplication.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-6 flex items-center gap-3 rounded-xl bg-green-50 p-4">
              <div className="rounded-xl bg-white p-3 text-green-700">
                <Store size={25} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">
                  {selectedApplication.kitchenName}
                </h3>
                <p className="text-sm text-gray-600">
                  {selectedApplication.category}
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[selectedApplication.status]}`}>
                {selectedApplication.status}
              </span>
            </div>

            <h3 className="mb-4 font-semibold text-gray-900">
              Owner & Kitchen Information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <InfoItem
                icon={Store}
                label="Kitchen Name"
                value={selectedApplication.kitchenName}
              />
              <InfoItem
                icon={FileText}
                label="Food Category"
                value={selectedApplication.category}
              />
              <InfoItem
                icon={Mail}
                label="Owner Email"
                value={selectedApplication.email}
              />
              <InfoItem
                icon={Phone}
                label="Phone Number"
                value={selectedApplication.phone}
              />
              <InfoItem
                icon={MapPin}
                label="Location"
                value={selectedApplication.address}
              />
              <InfoItem
                icon={CalendarDays}
                label="Application Date"
                value={selectedApplication.submitted}
              />
            </div>

            <div className="mt-6">
              <h3 className="mb-2 font-semibold text-gray-900">
                Kitchen Description
              </h3>
              <p className="rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                {selectedApplication.description}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="mb-3 font-semibold text-gray-900">
                Submitted Documents
              </h3>
              <div className="space-y-2">
                {selectedApplication.documents.map((document) => (
                  <div
                    key={document}
                    className="flex items-center gap-3 rounded-lg border border-gray-200 p-3"
                  >
                    <FileText size={18} className="text-green-700" />
                    <span className="flex-1 text-sm text-gray-700">
                      {document}
                    </span>
                    <span className="text-xs font-medium text-green-700">
                      Listed
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-xs text-gray-400">
                Demo document records only. Actual document uploads and previews
                will be connected later.
              </p>
            </div>

            {selectedApplication.rejectionReason && (
              <div className="mt-5 rounded-lg bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-700">
                  Rejection Reason
                </p>
                <p className="mt-1 text-sm text-red-600">
                  {selectedApplication.rejectionReason}
                </p>
              </div>
            )}

            {selectedApplication.status === "Pending" && (
              <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setRejectApplication(selectedApplication);
                    setSelectedApplication(null);
                  }}
                  className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  Reject Application
                </button>

                <button
                  type="button"
                  onClick={() => updateApplication(selectedApplication.id, "Approved")}
                  className="flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
                >
                  <Check size={17} />
                  Approve Kitchen
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Rejection Modal */}
      {rejectApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-bold text-gray-900">
              Reject Application
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              You are rejecting {rejectApplication.kitchenName}.
              Please provide a reason.
            </p>

            <textarea
              rows="4"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason..."
              className="mt-4 w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-green-600"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setRejectApplication(null)}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleReject}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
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

