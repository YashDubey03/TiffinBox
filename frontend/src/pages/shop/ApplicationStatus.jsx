
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import {
  Store,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCw,
  FileCheck,
  ShieldCheck,
  ArrowLeft,
  Headset,
  CalendarDays,
  Info,
  LoaderCircle,
} from "lucide-react";

import axiosInstance from "../../api/axiosInstance";

export default function ApplicationStatus() {
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchApplicationStatus = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await axiosInstance.get(
        "/shop/application-status",
        {
          withCredentials: true,
        }
      );

      const data = response.data;

      if (data.status === "approved") {
        navigate("/owner/dashboard", { replace: true });
        return;
      }

      if (data.status === "not_submitted") {
        navigate("/owner/setup", { replace: true });
        return;
      }

      setApplication(data);
    } catch (err) {
      console.error(
        "Application Status Error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
        "Unable to fetch your application status. Please try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchApplicationStatus();
  }, [fetchApplicationStatus]);

  const getStatusConfig = (status) => {
    switch (status) {
      case "pending":
        return {
          label: "Under Review",
          description:
            "Your application has been submitted successfully. Our admin team is reviewing your details.",
          icon: Clock,
          color: "amber",
        };

      case "rejected":
        return {
          label: "Application Rejected",
          description:
            "Your application was not approved. Please review the admin's feedback.",
          icon: XCircle,
          color: "red",
        };

      case "changes_requested":
        return {
          label: "Changes Required",
          description:
            "Our admin team has requested some changes to your application.",
          icon: AlertCircle,
          color: "orange",
        };

      case "suspended":
        return {
          label: "Shop Suspended",
          description:
            "Your shop account is currently suspended. Please contact support.",
          icon: ShieldCheck,
          color: "red",
        };

      default:
        return {
          label: "Status Unavailable",
          description: "We could not identify your application status.",
          icon: Info,
          color: "gray",
        };
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-center">
          <LoaderCircle className="w-10 h-10 text-orange-500 animate-spin mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-slate-800">
            Checking your application
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Please wait while we fetch your latest status.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />

          <h2 className="text-xl font-bold text-slate-800">
            Unable to load application
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            {error}
          </p>

          <button
            onClick={() => fetchApplicationStatus(true)}
            className="mt-6 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!application) return null;

  const status = application.status;
  const config = getStatusConfig(status);
  const StatusIcon = config.icon;
  const shop = application.shop || {};

  const isPending = status === "pending";
  const isRejected = status === "rejected";
  const isChangesRequested = status === "changes_requested";
  const isSuspended = status === "suspended";

  const statusColors = {
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    red: "bg-red-50 text-red-700 border-red-200",
    orange: "bg-orange-50 text-orange-700 border-orange-200",
    gray: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center">
              <Store className="w-6 h-6 text-orange-600" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900">
                TiffinBox
              </h1>
              <p className="text-xs text-slate-500">
                Shop Owner Portal
              </p>
            </div>
          </div>

          <button
            onClick={() => fetchApplicationStatus(true)}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
            />
            {refreshing ? "Refreshing..." : "Refresh Status"}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-10">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-orange-600 mb-2">
            SHOP APPLICATION
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Application Status
          </h2>

          <p className="text-slate-500 mt-2">
            Track the verification progress of your cloud kitchen.
          </p>
        </div>

        {/* Main Status Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-7 md:p-9">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    isPending
                      ? "bg-amber-100"
                      : isChangesRequested
                      ? "bg-orange-100"
                      : "bg-red-100"
                  }`}
                >
                  <StatusIcon
                    className={`w-8 h-8 ${
                      isPending
                        ? "text-amber-600"
                        : isChangesRequested
                        ? "text-orange-600"
                        : "text-red-600"
                    }`}
                  />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {config.label}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    {application.message}
                  </p>
                </div>
              </div>

              <span
                className={`inline-flex items-center w-fit px-4 py-2 rounded-full border text-sm font-bold ${
                  statusColors[config.color]
                }`}
              >
                {status.replaceAll("_", " ").toUpperCase()}
              </span>
            </div>

            <div className="mt-8 p-5 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-sm leading-7 text-slate-600">
                {config.description}
              </p>
            </div>
          </div>

          {/* Application Details */}
          <div className="border-t border-slate-100 p-7 md:p-9">
            <h3 className="font-bold text-lg text-slate-900 mb-6">
              Application Details
            </h3>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-slate-500 mb-2">
                  SHOP NAME
                </p>
                <div className="flex items-center gap-2 text-slate-800 font-semibold">
                  <Store className="w-4 h-4 text-orange-500" />
                  {shop.shopName || "Not available"}
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-2">
                  SHOP TYPE
                </p>
                <p className="font-semibold text-slate-800 capitalize">
                  {shop.shopType?.replaceAll("-", " ") || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-2">
                  SUBMISSION DATE
                </p>
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <CalendarDays className="w-4 h-4 text-orange-500" />
                  {formatDate(shop.createdAt)}
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500 mb-2">
                  REVIEW DATE
                </p>
                <p className="font-semibold text-slate-800">
                  {formatDate(shop.reviewedAt)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Information */}
        {isPending && (
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-6 flex gap-4">
            <Clock className="w-6 h-6 text-amber-600 shrink-0" />

            <div>
              <h3 className="font-bold text-amber-900">
                Your application is under review
              </h3>

              <p className="text-sm text-amber-800 mt-1 leading-6">
                Our admin team will verify your shop details and
                documents. You can refresh the status to check for
                updates. You do not need to submit another application.
              </p>
            </div>
          </div>
        )}

        {/* Rejection / Changes Information */}
        {(isRejected || isChangesRequested) && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />

              <h3 className="font-bold text-red-900">
                Admin Feedback
              </h3>
            </div>

            <div className="space-y-4">
              {application.rejectionReason && (
                <div>
                  <p className="text-xs font-bold text-red-700 uppercase mb-1">
                    {isRejected ? "Rejection Reason" : "Reason for Changes"}
                  </p>

                  <p className="text-sm text-red-900 leading-6">
                    {application.rejectionReason}
                  </p>
                </div>
              )}

              {application.adminRemarks && (
                <div>
                  <p className="text-xs font-bold text-red-700 uppercase mb-1">
                    Admin Remarks
                  </p>

                  <p className="text-sm text-red-900 leading-6">
                    {application.adminRemarks}
                  </p>
                </div>
              )}
            </div>

           
<div className="mt-5 pt-5 border-t border-red-200">
  <p className="text-sm text-red-800 mb-4">
    Please review the admin feedback carefully and update
    the required information before resubmitting.
  </p>

<button
  type="button"
  onClick={() =>
    navigate("/owner/shop/resubmit", {
      state: {
        shopId: shop._id,
        shopData: shop,
      },
    })
  }
  className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-700"
>
  <RefreshCw size={17} />
  Update & Resubmit Application
</button>
</div>

          </div>
        )}

        {/* Suspended Information */}
        {isSuspended && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-6">
            <h3 className="font-bold text-red-900">
              Account Suspension Notice
            </h3>

            <p className="text-sm text-red-800 mt-2">
              {application.adminRemarks ||
                "Your shop is currently suspended. Please contact TiffinBox support for further information."}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => navigate("/owner/login")}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-orange-600"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </button>

          <button
            onClick={() => navigate("/owner/support")}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
          >
            <Headset className="w-4 h-4" />
            Contact Support
          </button>
        </div>

        {/* Bottom Information */}
        <div className="mt-8 text-center">
          <p className="text-xs text-slate-400">
            <FileCheck className="w-3.5 h-3.5 inline mr-1" />
            TiffinBox Shop Verification System
          </p>
        </div>
      </main>
    </div>
  );
}