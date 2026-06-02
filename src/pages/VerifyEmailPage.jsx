import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ingredients18Photo from "../photos/ingredients18.png";
import ingredient17Photo from "../photos/ingredients17.png";

export default function VerifyEmailPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");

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
          background: " #f3f4f6",
          
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          padding: "30px 20px",
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
        {/* Top Image */}
        <div style={{ marginBottom: "20px", position: "relative" }}>
          <img
            src={ingredients18Photo}
            alt="banner"
            style={{ width: "100%", borderRadius: "12px" }}
          />
        </div>

      

        {/* Info Text */}
        <p
          style={{
            textAlign: "center",
            color: "#555",
            marginBottom: "30px",
            lineHeight: "1.6",
            fontSize: "14px",
          }}
        >
          We’ve sent an email to you <b>your@email.com</b>.<br />
          Please check your inbox to verify
        </p>

       

        {/* Next Button */}
        <button
          onClick={() => navigate("/upload-id")} // <-- Navigate to next page
          style={{
            width: "100%",
            padding: "14px",
            background: "red",
            color: "white",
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