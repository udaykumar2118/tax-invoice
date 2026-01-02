import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api"
});

export const createInvoice = (data) =>
  API.post("/invoices", data);

export const getInvoices = () =>
  API.get("/invoices");
