import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ingredient17Photo from "../photos/ingredients17.png";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  const goToSignup = () => {
    navigate("/register");
  };

  const goToForgotPassword = () => {
    navigate("/forgot-password");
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
      {/* Mobile App Container */}
      <div
        style={{
          width: "375px", // fixed mobile width
          height: "667px", // fixed mobile height (like iPhone 8)
          background: " #f3f4f6",
          
          boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          padding: "30px 20px",
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
        {/* Heading */}
        <h1 style={{ marginBottom: "12px", color: "#000", fontSize: "24px" }}>
          Welcome Back!
        </h1>

        {/* Subtext */}
        <p style={{ marginBottom: "25px", fontSize: "14px", color: "#555" }}>
          New to CosmoRemit?{" "}
          <strong
            style={{ cursor: "pointer", color: "#8B0000" }}
            onClick={goToSignup}
          >
            Sign up
          </strong>
        </p>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "90%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "14px",
          }}
        />

        {/* Password Input */}
        <div style={{ position: "relative", marginBottom: "15px" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "90%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "12px",
              color: "#8B0000",
              fontWeight: "bold",
            }}
          >
            {showPassword ? "HIDE" : "SHOW"}
          </span>
        </div>

        {/* Sign In Button */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "red",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "15px",
          }}
        >
          Sign In
        </button>

        {/* Forgot Password */}
        <p
          onClick={goToForgotPassword}
          style={{
            color: "#8B0000",
            fontSize: "14px",
            cursor: "pointer",
            marginBottom: "0",
          }}
        >
          Forgot password?
        </p>
      </div>
    </div>
  );
}