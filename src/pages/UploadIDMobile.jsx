import React from "react";
import { useNavigate } from "react-router-dom";

export default function UploadIDMobile() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <h3>Upload a valid ID</h3>

      <div style={uploadBox}>
        <p style={{ color: "red" }}>Click to Upload</p>
        <p style={{ fontSize: "12px" }}>
          Max file size: 25MB
        </p>
      </div>

      <label>Valid ID Type</label>
      <select style={input}>
        <option>-select-</option>
      </select>

      <label>Serial No</label>
      <input style={input} placeholder="Serial no" />

      <label>Exp date</label>
      <input style={input} placeholder="DD/MM/YYYY" />

      <button style={button} onClick={() => navigate("/upload-passport")}>
        Next
      </button>
    </div>
  );
}

const container = { padding: "20px" };

const uploadBox = {
  border: "2px dashed #ddd",
  padding: "30px",
  textAlign: "center",
  margin: "20px 0",
  borderRadius: "10px"
};

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const button = {
  width: "100%",
  padding: "14px",
  background: "red",
  color: "#fff",
  border: "none",
  borderRadius: "6px"
};