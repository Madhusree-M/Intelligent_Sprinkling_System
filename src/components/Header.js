import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const navLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/rover-controls", label: "Rover Controls" },
  { to: "/ai-analysis", label: "Disease Analysis" },
  { to: "/reports", label: "Reports" },
  { to: "/all-emails", label: "Notifications" },
];

const Header = ({ onLogout }) => {
  const navigate = useNavigate();
  return (
    <header
      style={{
        background: "#b2f7b2",
        color: "#222",
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        height: 72,
        boxShadow: "0 2px 8px rgba(34,139,34,0.10)",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Logo and Title (two lines) */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          fontWeight: 700,
          fontSize: 28,
          marginRight: 48,
          lineHeight: 1.1,
        }}
      >
        <span style={{ color: "#228B22", fontSize: 28, fontWeight: 700 }}>
          Sprinkler
        </span>
        <span
          style={{
            color: "#228B22",
            fontSize: 28,
            fontWeight: 700,
            marginLeft: 0,
            marginTop: -2,
          }}
        >
          Rover
        </span>
      </div>
      {/* Nav Links (horizontal) */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: 40,
          flex: 1,
          marginLeft: 24,
        }}
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              color: isActive ? "#228B22" : "#1b8c5a",
              fontWeight: isActive ? 700 : 600,
              fontSize: 20,
              cursor: "pointer",
              textDecoration: "none",
              borderBottom: isActive ? "2.5px solid #228B22" : "none",
              paddingBottom: 2,
              transition: "color 0.2s, border-bottom 0.2s",
            })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      {/* Logout */}
      <span
        style={{
          marginLeft: "auto",
          color: "#228B22",
          fontWeight: 700,
          fontSize: 20,
          cursor: "pointer",
        }}
        onClick={onLogout}
      >
        Logout
      </span>
    </header>
  );
};

export default Header;
