import React, { useState } from "react";
import axios from "axios";

const PdfUploader = () => {
  const [file, setFile] = useState(null);
  const [productName, setProductName] = useState("");
  const [message, setMessage] = useState("");
  const [revision, setRevision] = useState();
  const [description, setDescription] = useState();
  const [errorMsg, setErrorMsg] = useState('');
  const [colorText,setColorText] = useState('red');
const apiUrl = window.RUNTIME_CONFIG?.API_URL;


  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!productName.trim()) {
      setMessage("Product name is required.");
      return;
    }

    if (!file) {
      setMessage("Please select a PDF file to upload.");
      return;
    }
    if (!description) {
      setMessage("Description name is required.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("productName", productName); // Add productName to request
    formData.append("revision", revision);
    formData.append("description", description);

    try {
      const response = await axios.post(`${apiUrl}/pdf/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        },
      });

      setMessage("File uploaded successfully!");
      setColorText('green');
      setRevision('');
      setDescription('');
      setFile('');
      setProductName("");
    } catch (error) {
      setMessage(error.response.data.message);
      setColorText('red');
    }
  };

  return (<div>
      <form onSubmit={handleUpload} className="p-4 border rounded shadow bg-light" style={{ maxWidth: 500, margin: 'auto' }}>
       {message && <div style={{ color: colorText }}>{message}</div>}
        <div className="mb-3">
          <label htmlFor="productNumber" className="form-label">Product Number *</label>
          <input
            type="text"
            className={`form-control`}
            name="productName"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />

        </div>

        <div className="mb-3">
          <label htmlFor="revisionNumber" className="form-label">Revision Number *</label>
          <input
            type="number"
required className={`form-control`}
            value={revision} min="0"
            onChange={(e) => setRevision(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="file" className="form-label">Upload PDF *</label>
          <input
            type="file" className={`form-control`}
            accept="application/pdf"
            onChange={handleFileChange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description *</label>
          <textarea
            className="form-control"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>

    </div>
  );
};

export default PdfUploader;
