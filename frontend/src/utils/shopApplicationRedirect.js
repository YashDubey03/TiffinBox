
export const getShopApplicationRoute = (status) => {
  switch (status) {
    case "not_submitted":
      return "/shop/create";

    case "pending":
    case "rejected":
    case "changes_requested":
    case "suspended":
      return "/owner/application-status";

    case "approved":
      return "/owner/dashboard";

    default:
      return "/shop/create";
  }
};