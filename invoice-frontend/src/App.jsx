import { Routes, Route } from "react-router-dom";
import CreateInvoice from "./pages/CreateInvoice";
import InvoiceList from "./pages/InvoiceList";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InvoiceList />} />
      <Route path="/create" element={<CreateInvoice />} />
      <Route path="/edit/:id" element={<CreateInvoice />} />
    </Routes>
  );
}
