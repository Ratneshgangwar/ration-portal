import React from "react";
import BeneficiaryDashboard from "./beneficiary/BeneficiaryDashboard";
import ShopDashboard from "./shop/ShopDashboard";
import AdminDashboard from "./admin/AdminDashboard";

const DashboardRouter = ({ user }) => {
  const role = user?.role || localStorage.getItem("role");

  switch (role) {
    case "admin":
      return <AdminDashboard user={user} />;
    case "shop_keeper":
      return <ShopDashboard user={user} />;
    case "beneficiary":
    default:
      return <BeneficiaryDashboard user={user} />;
  }
};

export default DashboardRouter;
