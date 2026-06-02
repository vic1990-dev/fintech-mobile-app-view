import React, { useRef } from "react";

export default function PinInput({ pin, setPin, onComplete }) {
  const refs = useRef([]);

  const handleChange = (v, i) => {
    if (!/^\d?$/.test(v)) return;

    const newPin = [...pin];
    newPin[i] = v;
    setPin(newPin);

    if (v && i < 3) refs.current[i + 1].focus();

    if (i === 3 && v) onComplete(newPin.join(""));
  };

  return (
    <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
      {pin.map((d, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          value={d}
          onChange={(e) => handleChange(e.target.value, i)}
          maxLength={1}
          style={{
            width: "60px",
            height: "60px",
            textAlign: "center",
            fontSize: "22px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            background: "#f1f1f1"
          }}
        />
      ))}
    </div>
  );
}