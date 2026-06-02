import React from "react";

export default function Input({ label, ...props }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label style={{ fontSize: "13px", color: "#666" }}>
        {label}
      </label>

      <input
        {...props}
        style={{
          width: "100%",
          padding: "14px",
          marginTop: "5px",
          borderRadius: "8px",
          border: "1px solid #ddd",
          outline: "none",
          fontSize: "14px"
        }}
      />
    </div>
  );
}