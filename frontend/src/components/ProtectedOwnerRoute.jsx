
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const ProtectedOwnerRoute = () => {
  const [loading, setLoading] = useState(true);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const checkShopApproval = async () => {
      try {
        const response = await axiosInstance.get(
          "/shop/application-status",
          { withCredentials: true }
        );

        if (response.data?.success) {
          setApplicationStatus(response.data.status);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error(
          "Protected Owner Route Error:",
          err.response?.data || err.message
        );

        setError(true);
      } finally {
        setLoading(false);
      }
    };

    checkShopApproval();
  }, []);

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-gray-600 font-medium">
            Verifying shop approval...
          </p>
        </div>
      </div>
    );
  }

  // Authentication or API error
  if (error) {
    return <Navigate to="/login" replace />;
  }

  // Approved shop owner
  if (applicationStatus === "approved") {
    return <Outlet />;
  }

  // Shop application not submitted
  if (applicationStatus === "not_submitted") {
    return <Navigate to="/shop/create" replace />;
  }

  // Pending, rejected, changes requested, suspended
  if (
    ["pending", "rejected", "changes_requested", "suspended"].includes(
      applicationStatus
    )
  ) {
    return <Navigate to="/owner/application-status" replace />;
  }

  // Unknown status
  return <Navigate to="/login" replace />;
};

export default ProtectedOwnerRoute;
