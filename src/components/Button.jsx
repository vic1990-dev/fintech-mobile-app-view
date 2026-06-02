import React from "react";

export default function Button({ text, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "14px",
        background: disabled ? "#ccc" : "red",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontWeight: "bold",
        fontSize: "16px",
        transition: "0.2s",
        cursor: "pointer"
      }}
    >
      {text}
    </button>
  );
}