import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function UploadPassportMobile() {
  const navigate = useNavigate();
  const videoRef = useRef();
  const canvasRef = useRef();

  const [image, setImage] = useState(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => videoRef.current.srcObject = stream);
  }, []);

  const capture = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    setImage(canvas.toDataURL());
  };

  return (
    <div style={container}>
      <h3>Take a passport photograph</h3>

      <div style={circle}>
        {!image ? (
          <video ref={videoRef} autoPlay style={media} />
        ) : (
          <img src={image} alt="" style={media} />
        )}
      </div>

      {!image ? (
        <button style={smallBtn} onClick={capture}>Capture</button>
      ) : (
        <button style={smallBtn} onClick={() => setImage(null)}>Retake</button>
      )}

      <button style={button} onClick={() => navigate("/set-pin")}>
        Next
      </button>

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}

const container = { padding: "20px", textAlign: "center" };

const circle = {
  width: "150px",
  height: "150px",
  borderRadius: "50%",
  overflow: "hidden",
  background: "#333",
  margin: "20px auto"
};

const media = {
  width: "100%",
  height: "100%",
  objectFit: "cover"
};

const smallBtn = {
  marginTop: "10px",
  padding: "10px 20px"
};

const button = {
  width: "100%",
  marginTop: "20px",
  padding: "14px",
  background: "red",
  color: "#fff",
  border: "none",
  borderRadius: "6px"
};