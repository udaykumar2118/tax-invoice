import { useState } from "react";
import axios from "axios";
import CompanyLogoUpload from "../components/CompanyLogoUpload";

export default function CreateInvoice() {
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [companyLogo, setCompanyLogo] = useState(null);

  const [items, setItems] = useState([
    { description: "", hsnCode: "", quantity: 1, unitPrice: 0 },
  ]);

  /* ================= LOGO ================= */
  const handleLogoSelect = (file) => {
    const url = URL.createObjectURL(file);
    setCompanyLogo(url);
  };

  /* ================= ITEMS ================= */
  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const addItem = () => {
    setItems([
      ...items,
      { description: "", hsnCode: "", quantity: 1, unitPrice: 0 },
    ]);
  };

  /* ================= TOTALS ================= */
  const subtotal = items.reduce(
    (sum, i) => sum + i.quantity * i.unitPrice,
    0
  );

  const cgst = subtotal * 0.09;
  const sgst = subtotal * 0.09;
  const grandTotal = subtotal + cgst + sgst;

  /* ================= SAVE ================= */
  const saveInvoice = async () => {
    const payload = {
      invoiceNumber,
      invoiceDate: "2026-01-02",
      dueDate: "2026-01-10",
      paymentTerms: "Net 7",
      freight: 0,
      companyId: 1,
      customerId: 1,
      items,
    };

    await axios.post("http://localhost:8080/api/invoices", payload);
    alert("✅ Invoice Saved");
  };

  return (
    <div className="container my-4">
      <div className="card shadow p-4">

        {/* ================= HEADER ================= */}
        <div className="row mb-4 align-items-center">
          <div className="col-md-6 d-flex align-items-center gap-3">
            {companyLogo && (
              <img
                src={companyLogo}
                alt="Logo"
                style={{ height: "80px" }}
              />
            )}

            <div>
              <h4 className="mb-0">Sridix Tech Pvt Ltd</h4>
              <small>Surat, Gujarat</small><br />
              <small>GSTIN: 12ABCDE3456F1Z9</small><br />
              <small>Phone: 8889997777</small>
            </div>
          </div>

          <div className="col-md-6 text-end">
            <h2 className="text-uppercase">Tax Invoice</h2>
            <input
              className="form-control w-50 ms-auto mt-2"
              placeholder="Invoice Number"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
            />
            <small>Date: 02-01-2026</small>
          </div>
        </div>

        {/* ================= LOGO UPLOAD (6.5) ================= */}
        <div className="mb-4 logo-upload">
          <CompanyLogoUpload onLogoSelect={handleLogoSelect} />
        </div>

        {/* ================= CUSTOMER ================= */}
        <div className="mb-4">
          <h6>Bill To</h6>
          <strong>Learning Container</strong>
          <p className="mb-0">Surat</p>
          <p>GSTIN: 123456ABCTEST</p>
        </div>

        {/* ================= ITEMS TABLE ================= */}
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Description</th>
              <th>HSN</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>
                  <input
                    className="form-control"
                    value={item.description}
                    onChange={(e) =>
                      handleItemChange(i, "description", e.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    className="form-control"
                    value={item.hsnCode}
                    onChange={(e) =>
                      handleItemChange(i, "hsnCode", e.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(i, "quantity", Number(e.target.value))
                    }
                  />
                </td>
                <td>
                  <input
                    type="number"
                    className="form-control"
                    value={item.unitPrice}
                    onChange={(e) =>
                      handleItemChange(i, "unitPrice", Number(e.target.value))
                    }
                  />
                </td>
                <td>₹ {item.quantity * item.unitPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          className="btn btn-outline-secondary mb-3 w-100"
          onClick={addItem}
        >
          + Add Item
        </button>

        {/* ================= TOTALS ================= */}
        <div className="row justify-content-end">
          <div className="col-md-4">
            <table className="table">
              <tbody>
                <tr>
                  <td>Subtotal</td>
                  <td>₹ {subtotal}</td>
                </tr>
                <tr>
                  <td>CGST (9%)</td>
                  <td>₹ {cgst}</td>
                </tr>
                <tr>
                  <td>SGST (9%)</td>
                  <td>₹ {sgst}</td>
                </tr>
                <tr className="fw-bold">
                  <td>Grand Total</td>
                  <td>₹ {grandTotal}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= ACTIONS ================= */}
        <div className="text-end">
          <button
            className="btn btn-outline-secondary me-2"
            onClick={() => window.print()}
          >
            Print
          </button>
          <button className="btn btn-primary" onClick={saveInvoice}>
            Save Invoice
          </button>
        </div>
      </div>
    </div>
  );
}
