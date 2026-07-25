import api from "./api";

export const getReservations = () =>
  api.get("/reservations");

export const getUnpaidReservations = () =>
  api.get("/reservations/unpaid");

export const createReservation = (reservation) =>
  api.post("/reservations", reservation);

export const updateReservation = (id, reservation) =>
  api.put(`/reservations/${id}`, reservation);

export const deleteReservation = (id) =>
  api.delete(`/reservations/${id}`);

export const checkInReservation = (id) =>
  api.put(`/reservations/checkin/${id}`);

export const checkOutReservation = (id) =>
  api.put(`/reservations/checkout/${id}`);