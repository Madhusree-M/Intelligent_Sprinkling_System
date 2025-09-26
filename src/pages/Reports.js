import React, { useState } from "react";

const sampleReports = [
  { date: "2025-09-20", pesticide: 2.1, infection: 8, cost: 120 },
  { date: "2025-09-21", pesticide: 1.8, infection: 12, cost: 110 },
  { date: "2025-09-22", pesticide: 2.3, infection: 5, cost: 130 },
  { date: "2025-09-23", pesticide: 1.5, infection: 15, cost: 100 },
  { date: "2025-09-24", pesticide: 2.0, infection: 10, cost: 115 },
];

const Reports = () => {
  const [period, setPeriod] = useState("daily");

  // Simulate download
  const handleDownload = (type) => {
    alert(`Download as ${type} (not implemented)`);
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
        Reports
      </h2>
      <div style={{ marginBottom: 18 }}>
        <button
          onClick={() => setPeriod("daily")}
          style={{
            marginRight: 8,
            background: period === "daily" ? "#b2f7b2" : "#fff",
            border: "1.5px solid #228B22",
            borderRadius: 6,
            padding: "6px 18px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Daily
        </button>
        <button
          onClick={() => setPeriod("weekly")}
          style={{
            background: period === "weekly" ? "#b2f7b2" : "#fff",
            border: "1.5px solid #228B22",
            borderRadius: 6,
            padding: "6px 18px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Weekly
        </button>
      </div>
      {/* Table of reports */}
      <div
        style={{
          background: "#eaffea",
          borderRadius: 12,
          padding: 24,
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#228B22", marginBottom: 8 }}>
          {period.charAt(0).toUpperCase() + period.slice(1)} Reports
        </h3>
        <table
          style={{ width: "100%", fontSize: 16, borderCollapse: "collapse" }}
        >
          <thead>
            <tr style={{ color: "#228B22" }}>
              <th style={{ textAlign: "left", padding: 6 }}>Date</th>
              <th style={{ textAlign: "left", padding: 6 }}>Pesticide (L)</th>
              <th style={{ textAlign: "left", padding: 6 }}>Infection (%)</th>
              <th style={{ textAlign: "left", padding: 6 }}>Cost (₹)</th>
            </tr>
          </thead>
          <tbody>
            {sampleReports.map((r, i) => (
              <tr key={i} style={{ background: i % 2 ? "#fff" : "#f6fff6" }}>
                <td style={{ padding: 6 }}>{r.date}</td>
                <td style={{ padding: 6 }}>{r.pesticide}</td>
                <td style={{ padding: 6 }}>{r.infection}</td>
                <td style={{ padding: 6 }}>{r.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Trends and stats */}
      <div
        style={{
          background: "#eaffea",
          borderRadius: 12,
          padding: 24,
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#228B22", marginBottom: 8 }}>Trends & Savings</h3>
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
          <span>Infection Trend Graph Placeholder</span>
        </div>
        <div style={{ fontSize: 15, color: "#4b6043" }}>
          Cost savings and chemical usage reduction stats here.
        </div>
      </div>

      {/* Download buttons */}
      <div style={{ marginBottom: 24 }}>
        <button
          onClick={() => handleDownload("PDF")}
          style={{
            marginRight: 8,
            background: "#fff",
            border: "1.5px solid #228B22",
            borderRadius: 6,
            padding: "6px 18px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Download PDF
        </button>
        <button
          onClick={() => handleDownload("Excel")}
          style={{
            background: "#fff",
            border: "1.5px solid #228B22",
            borderRadius: 6,
            padding: "6px 18px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Download Excel
        </button>
      </div>
    </div>
  );
};

export default Reports;
