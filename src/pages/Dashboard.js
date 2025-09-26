import React, { useState, useEffect } from "react";

const getRandom = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const Dashboard = () => {
  // Simulated states
  const [roverOn, setRoverOn] = useState(true);
  const [soilMoisture, setSoilMoisture] = useState(45);
  const [temperature, setTemperature] = useState(28);
  const [infectionLevel, setInfectionLevel] = useState(5);
  const [sprinklerOn, setSprinklerOn] = useState(false);
  const [pesticideOn, setPesticideOn] = useState(false);
  const [roverLocation, setRoverLocation] = useState({
    lat: 28.61,
    lng: 77.23,
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSoilMoisture(getRandom(30, 70));
      setTemperature(getRandom(20, 38));
      setInfectionLevel(getRandom(0, 20));
      setRoverLocation({
        lat: 28.61 + Math.random() * 0.01,
        lng: 77.23 + Math.random() * 0.01,
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="main-content">
      <h2>Dashboard</h2>
      <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
        {/* Live rover status */}
        <div className="card" style={{ minWidth: 220, flex: 1 }}>
          <h3>Rover Status</h3>
          <span style={{ fontWeight: 600, fontSize: 20 }}>
            {roverOn ? "🟢 ON" : "🔴 OFF"}
          </span>
          <button
            style={{ marginLeft: 16 }}
            onClick={() => setRoverOn((v) => !v)}
          >
            {roverOn ? "Turn OFF" : "Turn ON"}
          </button>
        </div>

        {/* Real-time data */}
        <div className="card" style={{ minWidth: 220, flex: 1 }}>
          <h3>Sensor Data</h3>
          <div>
            Soil Moisture: <b>{soilMoisture}%</b>
          </div>
          <div>
            Temperature: <b>{temperature}°C</b>
          </div>
          <div>
            Infection Level: <b>{infectionLevel}%</b>
          </div>
        </div>

        {/* Map view */}
        <div className="card" style={{ minWidth: 260, flex: 2 }}>
          <h3>Rover Location</h3>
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
            <span>
              Map Placeholder
              <br />
              Lat: {roverLocation.lat.toFixed(5)}, Lng:{" "}
              {roverLocation.lng.toFixed(5)}
            </span>
          </div>
          <div style={{ fontSize: 13, color: "#4b6043" }}>
            (Integrate Google Maps or Mapbox for real map view)
          </div>
        </div>
      </div>

      {/* Quick toggles */}
      <div
        style={{ marginTop: 36, display: "flex", gap: 32, flexWrap: "wrap" }}
      >
        <div className="card" style={{ minWidth: 220, flex: 1 }}>
          <h3>Sprinkler</h3>
          <span style={{ fontWeight: 600, fontSize: 20 }}>
            {sprinklerOn ? "💧 ON" : "💧 OFF"}
          </span>
          <button
            style={{ marginLeft: 16 }}
            onClick={() => setSprinklerOn((v) => !v)}
          >
            {sprinklerOn ? "Stop" : "Start"}
          </button>
        </div>
        <div className="card" style={{ minWidth: 220, flex: 1 }}>
          <h3>Pesticide Spray</h3>
          <span style={{ fontWeight: 600, fontSize: 20 }}>
            {pesticideOn ? "🧴 ON" : "🧴 OFF"}
          </span>
          <button
            style={{ marginLeft: 16 }}
            onClick={() => setPesticideOn((v) => !v)}
          >
            {pesticideOn ? "Stop" : "Start"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
