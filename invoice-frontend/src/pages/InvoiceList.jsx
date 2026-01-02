import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const navigate = useNavigate();

  // 🔹 Load invoices
  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/invoices");
      setInvoices(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load invoices");
    }
  };

  // 🔹 Print invoice
  const printInvoice = (id) => {
    window.open(`http://localhost:8080/api/invoices/${id}/pdf`, "_blank");
  };

  // 🔹 Delete invoice (FIXED)
  const deleteInvoice = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this invoice?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8080/api/invoices/${id}`);

      // remove from UI immediately
      setInvoices((prev) => prev.filter((inv) => inv.id !== id));

      alert("Invoice deleted successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to delete invoice");
    }
  };

  return (
    <div className="container mt-4">
      {/* 🔹 HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Invoices</h2>

        <button
          className="btn btn-success"
          onClick={() => navigate("/create")}
        >
          ➕ Create Invoice
        </button>
      </div>

      {/* 🔹 TABLE */}
      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Invoice No</th>
            <th>Date</th>
            <th>Customer</th>
            <th>Grand Total</th>
            <th style={{ width: "280px" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {invoices.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">
                No invoices found
              </td>
            </tr>
          )}

          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.id}</td>
              <td>{inv.invoiceNumber}</td>
              <td>{inv.invoiceDate}</td>
              <td>{inv.customer?.name}</td>
              <td>₹ {inv.grandTotal}</td>

              <td>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={() => printInvoice(inv.id)}
                >
                  🖨 Print
                </button>

                <a
                  className="btn btn-sm btn-secondary me-2"
                  href={`http://localhost:8080/api/invoices/${inv.id}/pdf`}
                  target="_blank"
                  rel="noreferrer"
                >
                  ⬇ PDF
                </a>

                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => navigate(`/edit/${inv.id}`)}
                >
                  ✏ Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => deleteInvoice(inv.id)}
                >
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
