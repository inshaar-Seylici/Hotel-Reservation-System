import api from "./api";

// ===============================
// Dashboard Report
// ===============================

export const getDashboardReport = () =>
  api.get("/reports/dashboard");