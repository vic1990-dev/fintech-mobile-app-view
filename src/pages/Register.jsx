import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ingredient17Photo from "../photos/ingredients17.png";


export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);

  const [form, setForm] = useState({
    FirstName: "",
    LastName: "",
    CountryOfResidence: "",
    email: "",
    PhoneNumber: "",
    Password: "",
    ConfirmPassword: "",
  });

  const steps = ["Register", "Upload Credentials"];

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else navigate("/dashboard");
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
          // borderRadius: "20px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          padding: "30px 20px",
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
      

        {/* Steps Indicator */}
        {/* <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: "8px",
                borderRadius: "4px",
                backgroundColor: step > i ? "red" : "#ccc",
              }}
            />
          ))}
        </div> */}

        {/* Step 1: Form */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {Object.keys(form).map((key) => (
              <input
                key={key}
                type={
                  key.toLowerCase().includes("password")
                    ? showPassword
                      ? "text"
                      : "password"
                    : "text"
                }
                placeholder={key.replace(/([A-Z])/g, " $1")}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                style={{
                  width: "90%",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  fontSize: "14px",
                }}
              />
            ))}

            {/* Show/Hide Password */}
            <div
              style={{
                textAlign: "right",
                fontSize: "12px",
                color: "red",
                cursor: "pointer",
                marginBottom: "10px",
              }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide Passwords" : "Show Passwords"}
            </div>

            {/* Agree & Next */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span style={{ fontSize: "12px" }}>
                I agree to{" "}
                <span style={{ color: "red", cursor: "pointer" }}>Terms & Conditions</span> and{" "}
                <span style={{ color: "red", cursor: "pointer" }}>Privacy Policy</span>
              </span>
            </div>

            <button
            onClick={() => navigate("/verify")} // <-- Navigate to new page
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "12px",
              backgroundColor: "red",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            Next
          </button>
          </div>
        )}

       

      

        
      </div>
    </div>
  );
}