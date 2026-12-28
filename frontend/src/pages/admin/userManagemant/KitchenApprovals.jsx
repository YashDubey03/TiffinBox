
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../../api/axiosInstance";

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
  ExternalLink,
  Loader2,
  UserRound,
} from "lucide-react";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusLabel = (status) => {
  if (!status) return "Pending";

  return String(status)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

const statusStyle = {
  pending: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  changes_requested: "bg-blue-100 text-blue-700",
  suspended: "bg-gray-100 text-gray-700",
};

const getApplicationsFromResponse = (data) => {
  if (Array.isArray(data)) return data;

  const possibleArrays = [
    data?.shops,
    data?.applications,
    data?.owners,
    data?.data?.shops,
    data?.data?.applications,
    data?.data?.owners,
    data?.data,
  ];

  return possibleArrays.find(Array.isArray) || [];
};

// Collect uploaded document/image fields from the Shop document.
// This also supports additional document fields returned by the backend.
const getShopDocuments = (shop) => {
  const documents = [];
  const addedUrls = new Set();

  Object.entries(shop || {}).forEach(([key, value]) => {
    const isDocumentField =
      /image|document|license|licence|certificate|proof/i.test(key);

    if (!isDocumentField || !value) return;

    const url =
      typeof value === "string"
        ? value
        : value.url || value.secure_url;

    if (!url || addedUrls.has(url)) return;

    addedUrls.add(url);

    const name = key
      .replace(/([A-Z])/g, " $1")
      .replace(/[_-]/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
      .trim();

    documents.push({
      name,
      url,
    });
  });

  return documents;
};

const formatLocation = (location) => {
  if (typeof location === "string") return location;

  if (location && typeof location === "object") {
    return (
      location.name ||
      location.city ||
      location.location ||
      location.address ||
      "Location"
    );
  }

  return "Location";
};

// --------------------------------------------------
// Reusable Components
// --------------------------------------------------

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>

        <div className={`rounded-lg p-2.5 ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-gray-900">
        {value}
      </h2>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
        <Icon size={17} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>

        <p className="mt-1 break-words text-sm font-medium text-gray-800">
          {value || "N/A"}
        </p>
      </div>
    </div>
  );
}

// --------------------------------------------------
// Main Component
// --------------------------------------------------

export default function KitchenApprovals() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedApplication, setSelectedApplication] = useState(null);
  const [rejectApplication, setRejectApplication] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  // --------------------------------------------------
  // Fetch Applications
  // --------------------------------------------------

  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get(
        "/admin/owners/approvals",
        {
          withCredentials: true,
        }
      );

      const shops = getApplicationsFromResponse(response.data);

      const formattedApplications = shops.map((shop) => {
        const owner =
          shop.ownerId && typeof shop.ownerId === "object"
            ? shop.ownerId
            : shop.owner && typeof shop.owner === "object"
              ? shop.owner
              : {};

        const status = (
          shop.approvalStatus || "pending"
        ).toLowerCase();

        const fullAddress = [
          shop.address,
          shop.city,
          shop.state,
          shop.pincode,
        ]
          .filter(Boolean)
          .join(", ");

        return {
          // Preserve original backend fields
          ...shop,

          id: shop._id,
          _id: shop._id,

          kitchenName: shop.shopName || "Unnamed Kitchen",

          owner:
            shop.ownerName ||
            owner.name ||
            "N/A",

          email:
            shop.email ||
            owner.email ||
            "N/A",

          phone:
            shop.phone ||
            owner.phone ||
            "N/A",

          shopType: shop.shopType || "N/A",

          description:
            shop.description || "No description provided.",

          address: shop.address || "N/A",
          city: shop.city || "N/A",
          state: shop.state || "N/A",
          pincode: shop.pincode || "N/A",

          fullAddress: fullAddress || "N/A",

          deliveryLocations: Array.isArray(shop.deliveryLocations)
            ? shop.deliveryLocations
            : [],

          openingTime: shop.openingTime || "N/A",
          closingTime: shop.closingTime || "N/A",

          submitted: shop.createdAt,
          reviewedAt: shop.reviewedAt,

          status,

          verificationStatus:
            shop.verificationStatus || "pending",

          rejectionReason: shop.rejectionReason || "",
          adminRemarks: shop.adminRemarks || "",

          documents: getShopDocuments(shop),
        };
      });

      setApplications(formattedApplications);
    } catch (err) {
      console.error(
        "Fetch Applications Error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
          "Failed to load kitchen applications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  // --------------------------------------------------
  // Statistics
  // --------------------------------------------------

  const stats = useMemo(
    () => ({
      total: applications.length,

      pending: applications.filter(
        (application) => application.status === "pending"
      ).length,

      approved: applications.filter(
        (application) => application.status === "approved"
      ).length,

      rejected: applications.filter(
        (application) => application.status === "rejected"
      ).length,
    }),
    [applications]
  );

  // --------------------------------------------------
  // Search and Filters
  // --------------------------------------------------

  const filteredApplications = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return applications.filter((application) => {
      const matchesSearch =
        application.kitchenName.toLowerCase().includes(searchText) ||
        application.owner.toLowerCase().includes(searchText) ||
        application.id?.toLowerCase().includes(searchText) ||
        application.email.toLowerCase().includes(searchText) ||
        application.city.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  // --------------------------------------------------
  // Verify Documents
  // --------------------------------------------------

  const handleVerifyDocuments = async (application) => {
    if (!application?._id) return;

    if (!application.documents?.length) {
      window.alert(
        "No uploaded documents were found. Please check the application before verification."
      );
      return;
    }

    const confirmed = window.confirm(
      `Have you checked all submitted documents for ${application.kitchenName}?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);

      const response = await axiosInstance.patch(
        `/admin/owners/${application._id}/status`,
        {
          verificationStatus: "verified",
        },
        {
          withCredentials: true,
        }
      );

      const updatedShop = response.data?.shop;

      // Update application list immediately
      setApplications((previous) =>
        previous.map((item) =>
          item._id === application._id
            ? {
                ...item,
                ...(updatedShop || {}),
                verificationStatus:
                  updatedShop?.verificationStatus || "verified",
              }
            : item
        )
      );

      // Update currently opened modal
      setSelectedApplication((previous) =>
        previous && previous._id === application._id
          ? {
              ...previous,
              ...(updatedShop || {}),
              verificationStatus:
                updatedShop?.verificationStatus || "verified",
            }
          : previous
      );

      window.alert(
        response.data?.message ||
          "Documents verified successfully."
      );
    } catch (err) {
      console.error(
        "Document Verification Error:",
        err.response?.data || err.message
      );

      window.alert(
        err.response?.data?.message ||
          "Failed to verify documents."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // --------------------------------------------------
  // Update Application Status
  // --------------------------------------------------

  const updateApplication = async (
    id,
    approvalStatus,
    reason = ""
  ) => {
    try {
      setActionLoading(true);

      const response = await axiosInstance.patch(
        `/admin/owners/${id}/status`,
        {
          approvalStatus,
          ...(approvalStatus === "rejected"
            ? { rejectionReason: reason }
            : {}),
        },
        {
          withCredentials: true,
        }
      );

      await fetchApplications();

      setSelectedApplication(null);
      setRejectApplication(null);
      setRejectionReason("");

      window.alert(
        response.data?.message ||
          "Application status updated successfully."
      );
    } catch (err) {
      console.error(
        "Update Application Error:",
        err.response?.data || err.message
      );

      window.alert(
        err.response?.data?.message ||
          "Failed to update application status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // --------------------------------------------------
  // Approve
  // --------------------------------------------------

  const handleApprove = (application) => {
    if (!application?._id) return;

    if (application.verificationStatus !== "verified") {
      window.alert(
        "This kitchen's documents must be verified before approval."
      );
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to approve ${application.kitchenName}?`
    );

    if (!confirmed) return;

    updateApplication(application._id, "approved");
  };

  // --------------------------------------------------
  // Reject
  // --------------------------------------------------

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      window.alert("Please enter a rejection reason.");
      return;
    }

    if (!rejectApplication?._id) return;

    updateApplication(
      rejectApplication._id,
      "rejected",
      rejectionReason.trim()
    );
  };

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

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

      {/* Statistics */}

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

          <h3 className="font-semibold text-gray-800">
            Filter Applications
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search kitchen, owner, email or application ID..."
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
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="changes_requested">Changes Requested</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        <div className="mt-3 flex justify-between">
          <button
            type="button"
            onClick={fetchApplications}
            disabled={loading}
            className="flex items-center gap-2 text-sm text-green-700 hover:text-green-800 disabled:opacity-50"
          >
            <RefreshCcw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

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

      {/* Applications Table */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5">
          <h3 className="font-bold text-gray-900">
            All Applications
          </h3>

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
                <th className="px-5 py-4 text-center font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-14 text-center">
                    <Loader2
                      size={30}
                      className="mx-auto animate-spin text-green-700"
                    />

                    <p className="mt-3 text-sm text-gray-500">
                      Loading applications...
                    </p>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="6" className="py-14 text-center">
                    <p className="font-medium text-red-600">
                      {error}
                    </p>

                    <button
                      type="button"
                      onClick={fetchApplications}
                      className="mt-3 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Try Again
                    </button>
                  </td>
                </tr>
              ) : (
                filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {application.kitchenName}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {application.id} · {application.shopType}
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
                      {formatDate(application.submitted)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyle[application.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {getStatusLabel(application.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          title="View Application"
                          onClick={() =>
                            setSelectedApplication(application)
                          }
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Eye size={17} />
                        </button>

                        {application.status === "pending" && (
                          <>
                            <button
                              type="button"
                              title="Approve"
                              disabled={actionLoading}
                              onClick={() => handleApprove(application)}
                              className="rounded-lg p-2 text-green-600 hover:bg-green-50 disabled:opacity-50"
                            >
                              <Check size={17} />
                            </button>

                            <button
                              type="button"
                              title="Reject"
                              disabled={actionLoading}
                              onClick={() => {
                                setRejectApplication(application);
                                setRejectionReason("");
                              }}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                            >
                              <X size={17} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}

              {!loading &&
                !error &&
                filteredApplications.length === 0 && (
                  <tr>
                    <td colSpan="6" className="py-12 text-center">
                      <Store
                        size={35}
                        className="mx-auto text-gray-300"
                      />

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
          <div className="my-6 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            {/* Modal Header */}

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

            {/* Kitchen Header */}

            <div className="mb-6 flex items-center gap-3 rounded-xl bg-green-50 p-4">
              <div className="rounded-xl bg-white p-3 text-green-700">
                <Store size={25} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-gray-900">
                  {selectedApplication.kitchenName}
                </h3>

                <p className="text-sm text-gray-600">
                  {selectedApplication.shopType}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  statusStyle[selectedApplication.status] ||
                  "bg-gray-100 text-gray-700"
                }`}
              >
                {getStatusLabel(selectedApplication.status)}
              </span>
            </div>

            {/* Owner & Kitchen Information */}

            <h3 className="mb-4 font-semibold text-gray-900">
              Owner & Kitchen Information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <InfoItem
                icon={Store}
                label="Kitchen Name"
                value={selectedApplication.shopName}
              />

              <InfoItem
                icon={UserRound}
                label="Owner Name"
                value={selectedApplication.ownerName}
              />

              <InfoItem
                icon={Mail}
                label="Email Address"
                value={selectedApplication.email}
              />

              <InfoItem
                icon={Phone}
                label="Phone Number"
                value={selectedApplication.phone}
              />

              <InfoItem
                icon={Store}
                label="Kitchen Type"
                value={selectedApplication.shopType}
              />

              <InfoItem
                icon={MapPin}
                label="City"
                value={selectedApplication.city}
              />

              <InfoItem
                icon={MapPin}
                label="State"
                value={selectedApplication.state}
              />

              <InfoItem
                icon={MapPin}
                label="Pincode"
                value={selectedApplication.pincode}
              />

              <InfoItem
                icon={Clock}
                label="Opening Time"
                value={selectedApplication.openingTime}
              />

              <InfoItem
                icon={Clock}
                label="Closing Time"
                value={selectedApplication.closingTime}
              />

              <InfoItem
                icon={CalendarDays}
                label="Application Date"
                value={formatDate(selectedApplication.createdAt)}
              />

              <InfoItem
                icon={CalendarDays}
                label="Last Reviewed"
                value={formatDate(selectedApplication.reviewedAt)}
              />

              <InfoItem
                icon={CheckCircle2}
                label="Document Verification"
                value={getStatusLabel(
                  selectedApplication.verificationStatus
                )}
              />
            </div>

            {/* Complete Address */}

            <div className="mt-6">
              <h3 className="mb-2 font-semibold text-gray-900">
                Complete Address
              </h3>

              <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
                {selectedApplication.fullAddress || "N/A"}
              </p>
            </div>

            {/* Description */}

            <div className="mt-6">
              <h3 className="mb-2 font-semibold text-gray-900">
                Kitchen Description
              </h3>

              <p className="rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                {selectedApplication.description}
              </p>
            </div>

            {/* Delivery Locations */}

            <div className="mt-6">
              <h3 className="mb-3 font-semibold text-gray-900">
                Delivery Locations
              </h3>

              <div className="flex flex-wrap gap-2">
                {selectedApplication.deliveryLocations?.length > 0 ? (
                  selectedApplication.deliveryLocations.map(
                    (location, index) => (
                      <span
                        key={index}
                        className="rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-700"
                      >
                        {formatLocation(location)}
                      </span>
                    )
                  )
                ) : (
                  <p className="text-sm text-gray-500">
                    No delivery locations provided.
                  </p>
                )}
              </div>
            </div>

            {/* Submitted Documents */}

            <div className="mt-6">
              <h3 className="mb-3 font-semibold text-gray-900">
                Submitted Documents
              </h3>

              <div className="space-y-2">
                {selectedApplication.documents?.length > 0 ? (
                  selectedApplication.documents.map((document) => (
                    <div
                      key={document.name}
                      className="flex items-center gap-3 rounded-lg border border-gray-200 p-3"
                    >
                      <FileText
                        size={18}
                        className="text-green-700"
                      />

                      <span className="flex-1 text-sm text-gray-700">
                        {document.name}
                      </span>

                      <a
                        href={document.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
                      >
                        View
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
                    No uploaded documents found.
                  </p>
                )}
              </div>
            </div>

            {/* Rejection Reason */}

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

            {/* Admin Remarks */}

            {selectedApplication.adminRemarks && (
              <div className="mt-5 rounded-lg bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-700">
                  Admin Remarks
                </p>

                <p className="mt-1 text-sm text-blue-600">
                  {selectedApplication.adminRemarks}
                </p>
              </div>
            )}

            {/* Actions */}

            <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

              {selectedApplication.verificationStatus !== "verified" && (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={() =>
                    handleVerifyDocuments(selectedApplication)
                  }
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {actionLoading ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <CheckCircle2 size={17} />
                  )}

                  Verify Documents
                </button>
              )}

              {selectedApplication.status === "pending" && (
                <>
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => {
                      setRejectApplication(selectedApplication);
                      setSelectedApplication(null);
                    }}
                    className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    Reject Application
                  </button>

                  <button
                    type="button"
                    disabled={
                      actionLoading ||
                      selectedApplication.verificationStatus !== "verified"
                    }
                    onClick={() => handleApprove(selectedApplication)}
                    className="flex items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Check size={17} />
                    Approve Kitchen
                  </button>
                </>
              )}

            </div>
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
                disabled={actionLoading}
                onClick={() => {
                  setRejectApplication(null);
                  setRejectionReason("");
                }}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={actionLoading}
                onClick={handleReject}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {actionLoading && (
                  <Loader2 size={16} className="animate-spin" />
                )}

                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}