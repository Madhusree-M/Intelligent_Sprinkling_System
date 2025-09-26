import React from "react";

const sampleEmails = [
  {
    type: "Infection Alert",
    subject: "Infection detected in Zone 3",
    date: "2025-09-24",
    content:
      "AI detected infection level 18% in Zone 3. Immediate action recommended.",
  },
  {
    type: "Spraying Report",
    subject: "Spraying completed",
    date: "2025-09-23",
    content:
      "Sprinkler completed pesticide spraying in Zone 2. Total: 2.1L used.",
  },
  {
    type: "System Health",
    subject: "Low battery warning",
    date: "2025-09-22",
    content: "Rover battery below 20%. Please recharge soon.",
  },
  {
    type: "Advisory",
    subject: "Best practices for September",
    date: "2025-09-21",
    content:
      "Tips: Monitor soil moisture, avoid overwatering, check for leaf spots.",
  },
];

const AllEmails = () => (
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
      Emails & Notifications
    </h2>
    <div
      style={{
        background: "#eaffea",
        borderRadius: 12,
        padding: 24,
        marginBottom: 24,
      }}
    >
      <h3 style={{ color: "#228B22", marginBottom: 8 }}>
        Recent Alerts & Emails
      </h3>
      {sampleEmails.map((mail, i) => (
        <div
          key={i}
          style={{
            marginBottom: 18,
            padding: 12,
            background: "#fff",
            borderRadius: 8,
            boxShadow: "0 1px 4px #b2f7b2",
          }}
        >
          <div style={{ fontWeight: 700, color: "#228B22" }}>{mail.type}</div>
          <div style={{ fontWeight: 600 }}>{mail.subject}</div>
          <div style={{ fontSize: 14, color: "#4b6043" }}>{mail.date}</div>
          <div style={{ marginTop: 6 }}>{mail.content}</div>
        </div>
      ))}
    </div>
    <div style={{ background: "#eaffea", borderRadius: 12, padding: 24 }}>
      <h3 style={{ color: "#228B22", marginBottom: 8 }}>
        Types of Notifications
      </h3>
      <ul style={{ fontSize: 16, color: "#228B22" }}>
        <li>Automated alerts when infection detected</li>
        <li>Spraying completion reports</li>
        <li>System health notifications (low battery, errors)</li>
        <li>Farmer advisory emails (best practices)</li>
      </ul>
    </div>
  </div>
);

export default AllEmails;
