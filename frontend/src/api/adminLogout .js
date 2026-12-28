import axiosInstance from "./axiosInstance";

export const adminLogout = async () => {
  const response = await axiosInstance.post(
    "/admin/logout",
    {},
    {
      withCredentials: true,
    }
  );

  return response.data;
};