import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import heroImg from "../photos/hero.jpg";
import ingredientPhoto from "../photos/ingredients.png";
import ingredient1Photo from "../photos/ingredients1.png";
import ingredient2Photo from "../photos/ingredients2.png";
import ingredient5Photo from "../photos/ingredients5.png";
import ingredient7Photo from "../photos/ingredients7.png";
import ingredient9Photo from "../photos/ingredients9.png";
import ingredient10Photo from "../photos/ingredients10.png";
import ingredient11Photo from "../photos/ingredients11.png";
import ingredient12Photo from "../photos/ingredients12.png";
import ingredient14Photo from "../photos/ingredients14.png";
import ingredient15Photo from "../photos/ingredients15.png";
import ingredient16Photo from "../photos/ingredients16.png";

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 16px",
      backgroundColor: "#493030D6",
      color: "white",
    },
    hero: {
      padding: "20px 16px",
      backgroundImage: `url(${heroImg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      color: "white",
    },
    section: { padding: "16px" },
    card: {
      background: "white",
      padding: "20px",
      maxWidth: "250px",
      margin: "0 auto",
    },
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
      <img src={ingredient14Photo} alt="Top Banner" style={{ width: "100%" }} />
    </div>

    {/* NAVBAR */}
    <div style={styles.navbar}>
      <div style={{ fontWeight: "700", fontSize: "20px", color: "white" }}>
        Logo
      </div>
      <div
        onClick={() => setMenuOpen(true)}
        style={{ fontSize: "22px", cursor: "pointer" }}
      >
        ☰
      </div>
    </div>

    {/* SIDEBAR */}
    <div
      style={{
        position: "absolute",
        top: "0px", // aligns with top of hero section
        right: 0,
        width: "220px",
        height: "400px", // same height as hero section
        background: "white",
        boxShadow: "-2px 0 8px rgba(0,0,0,0.15)",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.3s ease",
        zIndex: 10
      }}
    >
      {/* TOP ROW: LOGO LEFT + CLOSE ICON RIGHT */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <div style={{ fontWeight: "700", fontSize: "20px", color: "#000" }}>
          LOGO
        </div>
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            fontSize: "18px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          ✕
        </div>
      </div>

      {/* TOP MENU */}
      <div>
        <p
          style={{
            fontSize: "14px",
            marginBottom: "12px",
            cursor: "pointer",
            fontWeight: "500",
          }}
          onClick={() => navigate("/faq")}
        >
          FAQ
        </p>

        <p
          style={{
            fontSize: "14px",
            cursor: "pointer",
            fontWeight: "500",
          }}
          onClick={() => navigate("/help")}
        >
          Help Center
        </p>
      </div>

      {/* LOGIN / SIGNUP BUTTONS IN SAME ROW */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => navigate("/login")}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ff2d20",
            background: "#fff",
            color: "#000",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            background: "#ff2d20",
            color: "#fff",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Sign up
        </button>
      </div>
    </div>

    {/* HERO */}
    <div style={styles.hero}>
      <h2 style={{ color: "white" }}>
        Send Money <br />
        <span style={{ color: "red" }}>without </span>Borders
      </h2>

      <div style={styles.card}>
        <img src={ingredient15Photo} alt="" style={{ width: "100%" }} />
      </div>
    </div>

    {/* REMAINING IMAGE SECTIONS */}
    <img src={ingredient16Photo} style={{ width: "100%" }} />
    <img src={ingredient12Photo} style={{ width: "100%" }} />
    <div style={styles.section}>
      <img src={ingredient2Photo} style={{ width: "100%" }} />
    </div>
    <div style={styles.section}>
      <img src={ingredient1Photo} style={{ width: "100%" }} />
    </div>
    <div style={styles.section}>
      <img src={ingredientPhoto} style={{ width: "100%" }} />
    </div>
    <img src={ingredient7Photo} style={{ width: "100%" }} />
    <div>
      <h3 style={{ textAlign: "center" }}>NEWS</h3>
      <img src={ingredient5Photo} style={{ width: "100%" }} />
    </div>
    <div style={styles.section}>
      <img src={ingredient9Photo} style={{ width: "100%" }} />
    </div>
    <img src={ingredient10Photo} style={{ width: "100%" }} />
    <img src={ingredient11Photo} style={{ width: "100%" }} />
  </div>
);
}