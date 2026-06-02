import React from "react";
import { useNavigate } from "react-router-dom";
import ingredient17Photo from "../photos/ingredients17.png";

export default function Residence() {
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
          borderRadius: "20px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          padding: "25px 20px",
          boxSizing: "border-box",
        }}
      >
        {/* Steps */}
        {/* <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "25px",
          }}
        >
          <Step label="Sign up" done />
          <Step label="Verify" done />
          <Step label="Upload" active />
        </div> */}

        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: "25px" }}>
          <h3 style={{ marginBottom: "8px", marginTop:"50px" }}>
            Upload proof of residence
          </h3>
          <p style={{ fontSize: "14px", color: "#555" }}>
            Upload a document that shows where you live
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
          <p style={{ color: "red", cursor: "pointer" }}>
            Click to Upload
          </p>
          <p style={{ fontSize: "12px", color: "#999" }}>
            or drag and drop (Max file size: 25 MB)
          </p>
        </div>

        {/* Next Button */}
        <button
          onClick={() => navigate("/set-pin")}
          style={{
            width: "100%",
            padding: "14px",
            background: "red",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

/* Step Component */
const Step = ({ label, done, active }) => (
  <div style={{ textAlign: "center" }}>
    <div
      style={{
        width: "36px",
        height: "36px",
        borderRadius: "8px",
        background: active ? "red" : "#eee",
        color: active ? "#fff" : "red",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        margin: "0 auto",
      }}
    >
      {done ? "✓" : active ? "3" : ""}
    </div>
    <span style={{ fontSize: "12px", color: active ? "#000" : "#888" }}>
      {label}
    </span>
  </div>
);