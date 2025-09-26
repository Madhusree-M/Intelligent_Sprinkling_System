import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { auth, googleProvider } from "./firebase";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import RoverControls from "./pages/RoverControls";
import AIAnalysis from "./pages/AIAnalysis";
import Reports from "./pages/Reports";
import AllEmails from "./pages/AllEmails";

function LoginPage({
  onLogin,
  loading,
  error,
  handleSubmit,
  handleGoogleSignIn,
  email,
  setEmail,
  password,
  setPassword,
}) {
  return (
    <div
      className="login-container"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e0ffe0 0%, #b2f7b2 100%)",
        fontFamily: "Segoe UI, sans-serif",
        backgroundImage:
          "url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.95)",
          padding: "2rem 2.5rem",
          borderRadius: "1rem",
          boxShadow: "0 4px 24px rgba(34,139,34,0.15)",
          maxWidth: 370,
          width: "100%",
          textAlign: "center",
          border: "2px solid #b2f7b2",
        }}
      >
        <img
          src={logo}
          alt="Smart Sprinkler Logo"
          style={{ width: 70, marginBottom: 16 }}
        />
        <h2
          style={{
            color: "#228B22",
            marginBottom: 8,
            fontFamily: "Georgia, serif",
          }}
        >
          Smart Sprinkler
        </h2>
        <p
          style={{
            color: "#4b6043",
            marginBottom: 24,
            fontSize: 15,
            fontWeight: 500,
          }}
        >
          Welcome to your agriculture automation platform
        </p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "0.7rem",
              marginBottom: 12,
              border: "1px solid #b2f7b2",
              borderRadius: 6,
              fontSize: 15,
              background: "#f6fff6",
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "0.7rem",
              marginBottom: 16,
              border: "1px solid #b2f7b2",
              borderRadius: 6,
              fontSize: 15,
              background: "#f6fff6",
            }}
          />
          {error && (
            <div style={{ color: "red", marginBottom: 10 }}>{error}</div>
          )}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.7rem",
              background: loading ? "#b2f7b2" : "#228B22",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              fontWeight: "bold",
              fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 2px 8px rgba(34,139,34,0.08)",
              transition: "background 0.2s",
              marginBottom: 10,
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          style={{
            width: "100%",
            padding: "0.7rem",
            background: "#fff",
            color: "#228B22",
            border: "1.5px solid #228B22",
            borderRadius: 6,
            fontWeight: "bold",
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 8,
            boxShadow: "0 2px 8px rgba(34,139,34,0.05)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
            alt="Google"
            style={{ width: 22, height: 22, marginRight: 8 }}
          />
          Sign up with Google
        </button>
      </div>
    </div>
  );
}

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [user, setUser] = useState(null);

  // For navigation after logout
  const navigate =
    window.location && window.location.pathname ? null : undefined;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      setSuccess(true);
      setUser(result.user);
    } catch (err) {
      setError("Invalid email or password.");
    }
    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(result.user);
      setSuccess(true);
    } catch (err) {
      setError("Google sign-in failed.");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setEmail("");
    setPassword("");
    setError("");
    setSuccess(false);
    window.location.href = "/login";
  };

  return (
    <Router>
      {user && <Header onLogout={handleLogout} />}
      <Routes>
        {/* Public route: login */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/dashboard" />
            ) : (
              <LoginPage
                onLogin={setUser}
                loading={loading}
                error={error}
                handleSubmit={handleSubmit}
                handleGoogleSignIn={handleGoogleSignIn}
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
              />
            )
          }
        />
        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/rover-controls"
          element={user ? <RoverControls /> : <Navigate to="/login" />}
        />
        <Route
          path="/ai-analysis"
          element={user ? <AIAnalysis /> : <Navigate to="/login" />}
        />
        <Route
          path="/reports"
          element={user ? <Reports /> : <Navigate to="/login" />}
        />
        <Route
          path="/all-emails"
          element={user ? <AllEmails /> : <Navigate to="/login" />}
        />
        {/* Default route */}
        <Route
          path="*"
          element={<Navigate to={user ? "/dashboard" : "/login"} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
