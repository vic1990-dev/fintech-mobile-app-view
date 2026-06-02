import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ingredient17Photo from "../photos/ingredients17.png";

export default function SetPin() {
  const navigate = useNavigate();
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value && index < 3) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleSubmit = () => {
    // Save PIN (optional)
    localStorage.setItem("userPin", pin.join(""));
    navigate("/confirm-pin"); // go to next page
  };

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
          padding: "30px 20px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        {/* Title */}
        <h3 style={{ marginBottom: "10px", marginTop:"50px"}}>
          Set Transaction PIN
        </h3>

        <p style={{ fontSize: "14px", color: "#555", marginBottom: "30px" }}>
          Create a 4-digit PIN for transactions
        </p>

        {/* PIN Boxes */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
            marginBottom: "40px",
          }}
        >
          {pin.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              maxLength={1}
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                textAlign: "center",
                fontSize: "24px",
                background: "#f9f9f9",
              }}
            />
          ))}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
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
          Continue
        </button>
      </div>
    </div>
  );
}