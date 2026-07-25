
import api from "./api";

// Get All Payments
export const getPayments = () =>
  api.get("/payments");

// Get Payment By Id
export const getPaymentById = (id) =>
  api.get(`/payments/${id}`);

// Create Payment
export const createPayment = (payment) =>
  api.post("/payments", payment);

// Update Payment
export const updatePayment = (id, payment) =>
  api.put(`/payments/${id}`, payment);

// Delete Payment
export const deletePayment = (id) =>
  api.delete(`/payments/${id}`);