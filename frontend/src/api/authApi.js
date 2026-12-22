
import axiosInstance from "./axiosInstance";

export const logoutUser = async () => {
  try {
    const response = await axiosInstance.post("/auth/logout");

    if (response.data.success) {
      localStorage.removeItem("tiffinbox_user");
      localStorage.removeItem("tiffinbox_token");
    }

    return response.data;
  } catch (error) {
    console.error(
      "Logout Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
