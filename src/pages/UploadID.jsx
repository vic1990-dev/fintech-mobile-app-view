import React from "react";
import { useNavigate } from "react-router-dom";
import ingredient17Photo from "../photos/ingredients17.png";


export default function UploadID() {
  const navigate = useNavigate();

  return (
    <div
              style={{
                width: "375px",
                margin: "0 auto",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* TOP IMAGE - ingredient14Photo */}
              <div style={{ width: "100%" }}>
                <img src={ingredient17Photo} alt="Top Banner" style={{ width: "95%" }} />
              </div>
      {/* Mobile Container */}
      <div
        style={{
          width: "375px",
          minHeight: "667px",
          background: "#f3f4f6",
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          padding: "30px 20px",
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
       

        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h2 style={{ marginBottom: "10px" }}>Upload a valid ID</h2>
          <p style={{ fontSize: "14px", color: "#555" }}>
            Please upload a valid National ID, driver's license, or voters card
          </p>
        </div>

        {/* Upload Box */}
        <div
          style={{
            border: "2px dashed #ddd",
            borderRadius: "10px",
            padding: "30px",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <p style={{ color: "red", cursor: "pointer" }}>Click to Upload</p>
          <p style={{ fontSize: "12px", color: "#999" }}>
            or drag and drop (Max file size: 25 MB)
          </p>
        </div>

        {/* Inputs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontSize: "14px", color: "#0b0909" }}>Valid ID type</label>
            <select style={inputStyle}>
              <option>-select-</option>
            </select>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontSize: "14px", color: "#0b0909" }}>Serial No</label>
            <input type="text" placeholder="Serial no" style={inputStyle} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label style={{ fontSize: "14px", color: "#0b0909" }}>Exp date</label>
            <input type="text" placeholder="DD/MM/YYYY" style={inputStyle} />
          </div>
        </div>

        {/* Next Button */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            style={{
              background: "red",
              color: "#fff",
              padding: "14px",
              width: "100%",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
            }}
            onClick={() => navigate("/upload-passport")} // Navigate to next page
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  width: "100%",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
};