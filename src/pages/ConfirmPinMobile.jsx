import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ConfirmPinMobile() {
  const navigate = useNavigate();
  const [pin, setPin] = useState(["", "", "", ""]);

  const handleChange = (v, i) => {
    if (!/^\d?$/.test(v)) return;

    const newPin = [...pin];
    newPin[i] = v;
    setPin(newPin);

    if (i === 3 && v) {
      const saved = localStorage.getItem("userPin");

      if (newPin.join("") === saved) {
        navigate("/login");
      } else {
        alert("Pin mismatch");
        setPin(["", "", "", ""]);
      }
    }
  };

  return (
    <div style={container}>
      <h3>Confirm Pin</h3>

      <div style={row}>
        {pin.map((d, i) => (
          <input key={i}
            value={d}
            onChange={(e) => handleChange(e.target.value, i)}
            style={box}
          />
        ))}
      </div>
    </div>
  );
}

const container = { padding: "20px", textAlign: "center" };

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "30px"
};

const box = {
  width: "60px",
  height: "60px",
  background: "#ccc",
  textAlign: "center",
  fontSize: "20px",
  border: "none"
};