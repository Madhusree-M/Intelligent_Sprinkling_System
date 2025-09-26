import React, { useState } from "react";

const AIAnalysis = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [detection, setDetection] = useState(null);
  const [history, setHistory] = useState([
    { date: "2025-09-20", infection: 8 },
    { date: "2025-09-21", infection: 12 },
    { date: "2025-09-22", infection: 5 },
    { date: "2025-09-23", infection: 15 },
    { date: "2025-09-24", infection: 10 },
  ]);

  // Simulate AI detection
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      // Simulate detection
      setTimeout(() => {
        const infection = Math.floor(Math.random() * 30);
        const confidence = (80 + Math.random() * 20).toFixed(1);
        setDetection({ infection, confidence });
        setHistory((h) => [
          ...h,
          { date: new Date().toISOString().slice(0, 10), infection },
        ]);
      }, 1200);
    }
  };

  return (
    <div
      style={{
        color: "#222",
        padding: 40,
        fontSize: 18,
        maxWidth: 900,
        margin: "0 auto",
      }}
    >
      <h2 style={{ color: "#228B22", fontSize: 32, marginBottom: 16 }}>
        AI Analysis
      </h2>
      {/* Upload image */}
      <div
        style={{
          background: "#eaffea",
          borderRadius: 12,
          padding: 24,
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#228B22", marginBottom: 8 }}>
          Upload Plant Image
        </h3>
        <input type="file" accept="image/*" onChange={handleImageUpload} />
        {selectedImage && (
          <div style={{ marginTop: 16 }}>
            <img
              src={selectedImage}
              alt="Plant"
              style={{
                maxWidth: 180,
                borderRadius: 8,
                border: "2px solid #b2f7b2",
              }}
            />
          </div>
        )}
        {detection && (
          <div style={{ marginTop: 16, fontSize: 18 }}>
            <b>Infection Level:</b> {detection.infection}%<br />
            <b>Confidence:</b> {detection.confidence}%
          </div>
        )}
      </div>

      {/* Historical graph placeholder */}
      <div
        style={{
          background: "#eaffea",
          borderRadius: 12,
          padding: 24,
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#228B22", marginBottom: 8 }}>
          Historical Disease Detection
        </h3>
        <div
          style={{
            width: "100%",
            height: 120,
            background: "#b2f7b2",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            color: "#228B22",
            marginBottom: 8,
          }}
        >
          <span>Graph Placeholder</span>
        </div>
        <div style={{ fontSize: 15, color: "#4b6043" }}>
          {history.slice(-5).map((h, i) => (
            <div key={i}>
              {h.date}: Infection {h.infection}%
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAnalysis;
