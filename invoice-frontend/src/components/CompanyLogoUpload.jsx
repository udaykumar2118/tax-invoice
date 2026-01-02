import { useState } from "react";

export default function CompanyLogoUpload({ onLogoSelect }) {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
      onLogoSelect(reader.result); // send logo to parent
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="form-label fw-bold">Company Logo</label>
      <input
        type="file"
        className="form-control"
        accept="image/*"
        onChange={handleChange}
      />

      {preview && (
        <img
          src={preview}
          alt="Company Logo"
          style={{ height: "80px", marginTop: "10px" }}
        />
      )}
    </div>
  );
}
