import React, { useState } from "react";

const RoverControls = () => {
  const [spraying, setSpraying] = useState(false);
  const [mode, setMode] = useState("manual");
  const [direction, setDirection] = useState("");

  // Simulate joystick control
  const handleMove = (dir) => {
    setDirection(dir);
    setTimeout(() => setDirection(""), 500);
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
        Rover Controls
      </h2>
      <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
        {/* Joystick/Web control */}
        <div
          style={{
            background: "#eaffea",
            borderRadius: 12,
            padding: 24,
            minWidth: 260,
            flex: 2,
          }}
        >
          <h3 style={{ color: "#228B22", marginBottom: 8 }}>Manual Joystick</h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <button
              onClick={() => handleMove("up")}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                background: direction === "up" ? "#b2f7b2" : "#fff",
                border: "2px solid #228B22",
                fontSize: 22,
                marginBottom: 4,
              }}
            >
              ↑
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => handleMove("left")}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  background: direction === "left" ? "#b2f7b2" : "#fff",
                  border: "2px solid #228B22",
                  fontSize: 22,
                }}
              >
                ←
              </button>
              <button
                onClick={() => handleMove("stop")}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  background: direction === "stop" ? "#b2f7b2" : "#fff",
                  border: "2px solid #228B22",
                  fontSize: 22,
                }}
              >
                ■
              </button>
              <button
                onClick={() => handleMove("right")}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  background: direction === "right" ? "#b2f7b2" : "#fff",
                  border: "2px solid #228B22",
                  fontSize: 22,
                }}
              >
                →
              </button>
            </div>
            <button
              onClick={() => handleMove("down")}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                background: direction === "down" ? "#b2f7b2" : "#fff",
                border: "2px solid #228B22",
                fontSize: 22,
                marginTop: 4,
              }}
            >
              ↓
            </button>
          </div>
          <div style={{ marginTop: 10, fontSize: 15, color: "#4b6043" }}>
            {direction ? `Moving: ${direction.toUpperCase()}` : ""}
          </div>
        </div>

        {/* Spray controls */}
        <div
          style={{
            background: "#eaffea",
            borderRadius: 12,
            padding: 24,
            minWidth: 220,
            flex: 1,
          }}
        >
          <h3 style={{ color: "#228B22", marginBottom: 8 }}>Spraying</h3>
          <span style={{ fontWeight: 600, fontSize: 20 }}>
            {spraying ? "💧 Spraying" : "💧 Stopped"}
          </span>
          <button
            style={{
              marginLeft: 16,
              padding: "6px 18px",
              borderRadius: 6,
              border: "none",
              background: spraying ? "#ffb2b2" : "#b2f7b2",
              color: "#222",
              fontWeight: 600,
              cursor: "pointer",
            }}
            onClick={() => setSpraying((v) => !v)}
          >
            {spraying ? "Stop" : "Start"}
          </button>
        </div>

        {/* Camera live feed */}
        <div
          style={{
            background: "#eaffea",
            borderRadius: 12,
            padding: 24,
            minWidth: 260,
            flex: 2,
          }}
        >
          <h3 style={{ color: "#228B22", marginBottom: 8 }}>Camera (FPV)</h3>
          <div
            style={{
              width: "100%",
              height: 180,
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
            <span>Camera Feed Placeholder</span>
          </div>
          <div style={{ fontSize: 13, color: "#4b6043" }}>
            (Integrate real camera stream here)
          </div>
        </div>
      </div>

      {/* Mode switch */}
      <div
        style={{ marginTop: 36, display: "flex", gap: 32, flexWrap: "wrap" }}
      >
        <div
          style={{
            background: "#eaffea",
            borderRadius: 12,
            padding: 24,
            minWidth: 220,
            flex: 1,
          }}
        >
          <h3 style={{ color: "#228B22", marginBottom: 8 }}>Mode</h3>
          <span style={{ fontWeight: 600, fontSize: 20 }}>
            {mode === "manual" ? "Manual" : "Auto"}
          </span>
          <button
            style={{
              marginLeft: 16,
              padding: "6px 18px",
              borderRadius: 6,
              border: "none",
              background: mode === "manual" ? "#b2f7b2" : "#ffb2b2",
              color: "#222",
              fontWeight: 600,
              cursor: "pointer",
            }}
            onClick={() => setMode((m) => (m === "manual" ? "auto" : "manual"))}
          >
            Switch to {mode === "manual" ? "Auto" : "Manual"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoverControls;
