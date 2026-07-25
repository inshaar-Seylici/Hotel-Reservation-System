import api from "./api";

export const getInvoice = (id) =>
    api.get(`/payments/invoice/${id}`);