import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ingredient17Photo from "../photos/ingredients17.png";

export default function UploadPassport() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);

  // Start Camera (no alert)
  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      // silently fail (no alert)
    }
  };

  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/png");
    setCapturedImage(imageData);

    stopCamera();
  };

  const retake = () => {
    setCapturedImage(null);
    startCamera();
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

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
        {/* Steps
        <div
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
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <h3 style={{ margin:"30px", fontSize:"20px" }}>Take a passport photograph</h3>
        </div>

        {/* Camera Circle */}
        <div
          style={{
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            background: "#333",
            margin: "20px auto",
            overflow: "hidden",
          }}
        >
          {!capturedImage ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <img
              src={capturedImage}
              alt="captured"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          )}
        </div>

        <canvas ref={canvasRef} style={{ display: "none" }} />

        {/* Buttons */}
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          {!capturedImage ? (
            <button
              onClick={capturePhoto}
              style={{
                background: "black",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                marginTop:"30px"
              }}
            >
              Capture
            </button>
          ) : (
            <button
              onClick={retake}
              style={{
                background: "#777",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Retake
            </button>
          )}
        </div>

        {/* Next Button (ALWAYS ENABLED) */}
        <div style={{ marginTop: "30px" }}>
          <button
            onClick={() => navigate("/residence")}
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